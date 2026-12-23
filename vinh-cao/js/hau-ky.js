// Hậu kỳ (xử lý ảnh sau khi vẽ, giống chỉnh màu phim):
// tia nắng xuyên khe -> quầng sáng (bloom) -> nén dải sáng ACES -> chỉnh màu, tối góc, hạt phim.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { Pass, FullScreenQuad } from 'three/addons/postprocessing/Pass.js';

// Tia nắng xuyên sương, tách hai bước để rẻ hơn:
//  (1) tính tia (16 mẫu dọc hướng về mặt trời) ở NỬA độ phân giải: tia vốn mờ nhoè nên không mất nét,
//      mà số điểm phải tính chỉ còn 1/4;
//  (2) ghép: ảnh gốc (đã lọc điểm hỏng NaN/vô cực, nén điểm quá chói) + tia phóng lên cỡ đầy đủ.
// Khi tia tắt (ánh sáng Chiều, hoặc mặt trời ngoài khung) thì bỏ hẳn bước (1).
const GLSL_SACH = /* glsl */ `
	// Lọc điểm ảnh hỏng: NaN (không phải số) hoặc vô cực. Một điểm hỏng mà lọt sang bước quầng sáng
	// sẽ lan thành cả khung đen. max/min trên card Direct3D trả về số thường khi gặp NaN; isnan bắt phần còn lại.
	vec3 sach(vec3 c){
		c = min(max(c, vec3(0.0)), vec3(60000.0));
		return (any(isnan(c)) || any(isinf(c))) ? vec3(0.0) : c;
	}`;
const VS_PHANG = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
const FS_TIA = /* glsl */ `
	uniform sampler2D tDiffuse; uniform vec2 uSun; uniform float uManh; uniform float uNguong; uniform vec3 uMau;
	varying vec2 vUv;
	${GLSL_SACH}
	void main(){
		vec2 d = uSun - vUv;
		vec2 buoc = d * 0.7 / 16.0;
		float jit = fract(sin(dot(vUv * 1000.0, vec2(12.9898, 78.233))) * 43758.5453);
		vec2 uv = vUv + buoc * jit;
		float suyGiam = 1.0;
		vec3 tong = vec3(0.0);
		for (int i = 0; i < 16; i++){
			uv += buoc;
			vec3 c = sach(texture2D(tDiffuse, clamp(uv, 0.001, 0.999)).rgb);
			float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
			float w = clamp((l - uNguong) / uNguong, 0.0, 1.0);
			tong += min(c / max(l, 1e-4), vec3(3.0)) * w * suyGiam;
			suyGiam *= 0.871;
		}
		tong /= 16.0;
		float gan = exp(-length(d * vec2(1.6, 1.0)) * 2.2);
		gl_FragColor = vec4(tong * uManh * uMau * (0.15 + 0.85 * gan), 1.0);
	}`;
const FS_GHEP = /* glsl */ `
	uniform sampler2D tDiffuse; uniform sampler2D tTia; uniform float uCoTia;
	varying vec2 vUv;
	${GLSL_SACH}
	void main(){
		vec4 goc = texture2D(tDiffuse, vUv);
		goc.rgb = sach(goc.rgb);
		// nén điểm quá chói (đĩa mặt trời ~ hàng chục lần trời thường) để quầng sáng không lan trắng cả khung
		float lg = dot(goc.rgb, vec3(0.2126, 0.7152, 0.0722));
		goc.rgb *= min(1.0, 6.0 / max(lg, 1e-4));
		if (uCoTia > 0.5) goc.rgb += sach(texture2D(tTia, vUv).rgb);
		gl_FragColor = goc;
	}`;

// Chỉ cảnh hình học cần lấy nhiều mẫu ở cạnh. Không lấy lại MSAA cho từng lớp ảnh toàn màn hình.
class PassCanh extends RenderPass {
  constructor(canh, camera, samples) {
    super(canh, camera);
    if (samples) {
      this.target = new THREE.WebGLRenderTarget(1, 1, {
        type: THREE.HalfFloatType,
        samples,
        resolveDepthBuffer: false,
      });
    }
  }
  setSize(w, h) {
    this.target?.setSize(w, h);
  }
  render(renderer, write, read, dt, mask) {
    super.render(renderer, write, this.target ?? read, dt, mask);
  }
  dispose() {
    this.target?.dispose();
  }
}

class PassTia extends Pass {
  constructor(sceneTarget) {
    super();
    this.sceneTarget = sceneTarget;
    this.uniforms = {
      tDiffuse: { value: null },
      tTia: { value: null },
      uCoTia: { value: 0 },
      uSun: { value: new THREE.Vector2(0.5, 0.5) },
      uManh: { value: 0.0 },
      uNguong: { value: 4.0 },
      uMau: { value: new THREE.Color(1, 0.8, 0.6) },
    };
    const tao = (fs) =>
      new THREE.ShaderMaterial({
        uniforms: this.uniforms,
        vertexShader: VS_PHANG,
        fragmentShader: fs,
        depthTest: false,
        depthWrite: false,
      });
    this.matTia = tao(FS_TIA);
    this.matGhep = tao(FS_GHEP);
    this.quad = new FullScreenQuad(this.matGhep);
    this.rtNua = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, depthBuffer: false });
  }
  setSize(w, h) {
    this.rtNua.setSize(Math.max(1, Math.ceil(w / 2)), Math.max(1, Math.ceil(h / 2)));
  }
  render(renderer, writeBuffer, readBuffer) {
    const u = this.uniforms;
    u.tDiffuse.value = (this.sceneTarget ?? readBuffer).texture;
    u.uCoTia.value = u.uManh.value > 0.001 ? 1 : 0;
    if (u.uCoTia.value) {
      this.quad.material = this.matTia;
      renderer.setRenderTarget(this.rtNua);
      this.quad.render(renderer);
      u.tTia.value = this.rtNua.texture;
    }
    this.quad.material = this.matGhep;
    renderer.setRenderTarget(this.renderToScreen ? null : writeBuffer);
    if (this.clear) renderer.clear();
    this.quad.render(renderer);
  }
  dispose() {
    this.matTia.dispose();
    this.matGhep.dispose();
    this.rtNua.dispose();
    this.quad.dispose();
  }
}

const ChinhMau = {
  uniforms: {
    tDiffuse: { value: null },
    uThoiGian: { value: 0 },
    uToiGoc: { value: 0.18 },
    uAm: { value: 0.22 },
    uLanh: { value: 0.25 },
    uBaoHoa: { value: 1.08 },
    uTuongPhan: { value: 0.23 },
    uHat: { value: 0.004 },
  },
  vertexShader:
    'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: /* glsl */ `
		uniform sampler2D tDiffuse; uniform float uThoiGian, uToiGoc, uAm, uLanh, uBaoHoa, uTuongPhan, uHat;
		varying vec2 vUv;
		float hash(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
		void main(){
			vec2 q = vUv - 0.5;
			float r2 = dot(q, q);
			// Tăng tương phản cục bộ vừa đủ, không tách màu ở viền kính.
            vec2 dx = 1.0 / vec2(textureSize(tDiffuse, 0));
            vec3 c = texture2D(tDiffuse, vUv).rgb;
            vec3 n = texture2D(tDiffuse,vUv + vec2(0,dx.y)).rgb;
            vec3 s = texture2D(tDiffuse,vUv - vec2(0,dx.y)).rgb;
            vec3 e = texture2D(tDiffuse,vUv + vec2(dx.x,0)).rgb;
            vec3 w = texture2D(tDiffuse,vUv - vec2(dx.x,0)).rgb;
            vec3 lo = min(min(n,s),min(e,w)), hi = max(max(n,s),max(e,w));
            vec3 edge = c - (n+s+e+w)*0.25;
            float strength = 0.38 - 0.35*smoothstep(0.10,0.58,max(hi.r-lo.r,max(hi.g-lo.g,hi.b-lo.b)));
            c += clamp(edge*strength, vec3(-0.024),vec3(0.024));
            float l = dot(c, vec3(0.299, 0.587, 0.114));
			c = mix(c, c * vec3(0.9, 1.0, 1.1), (1.0 - smoothstep(0.0, 0.6, l)) * uLanh);
			c = mix(c, c * vec3(1.07, 1.0, 0.9), smoothstep(0.35, 1.0, l) * uAm);
			c = mix(c, c * c * (3.0 - 2.0 * c), uTuongPhan);
			l = dot(c, vec3(0.299, 0.587, 0.114));
			c = mix(vec3(l), c, uBaoHoa);
			c *= 1.0 - r2 * uToiGoc * 2.2;
			c += (hash(vUv * vec2(1920.0, 1080.0) + fract(uThoiGian) * 100.0) - 0.5) * uHat;
			gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
		}`,
};

export function taoHauKy(renderer, canh, camera, w, h, o = {}) {
  const pr = renderer.getPixelRatio();
  const rt = new THREE.WebGLRenderTarget(w * pr, h * pr, {
    type: THREE.HalfFloatType,
    depthBuffer: !o.msaa,
  });
  const composer = new EffectComposer(renderer, rt);
  const scenePass = new PassCanh(canh, camera, o.msaa);
  composer.addPass(scenePass);
  const tia = new PassTia(scenePass.target);
  composer.addPass(tia);
  const bloom = new UnrealBloomPass(new THREE.Vector2(w, h), 0.3, 0.45, 1.2);
  // Lọc sáng "đầu gối mềm": chỉ phần sáng VƯỢT ngưỡng mới loè, nên bầu trời sáng vừa không làm mờ cả cảnh.
  bloom.materialHighPassFilter.fragmentShader = /* glsl */ `
		uniform sampler2D tDiffuse; uniform float luminosityThreshold; uniform float smoothWidth;
		varying vec2 vUv;
		void main(){
			vec4 t = texture2D(tDiffuse, vUv);
			float l = dot(t.rgb, vec3(0.2126, 0.7152, 0.0722));
			float k = max(l - luminosityThreshold, 0.0);
			k = k * k / (k + 0.6);
			gl_FragColor = vec4(t.rgb * (k / max(l, 1e-4)), 1.0);
		}`;
  bloom.materialHighPassFilter.needsUpdate = true;
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
  const mau = new ShaderPass(ChinhMau);
  composer.addPass(mau);
  const tam = new THREE.Vector3();
  return {
    composer,
    tia,
    bloom,
    mau,
    // Biên dịch với cùng đích HDR như lúc vẽ, tránh tạo thêm một bộ shader cho màn hình.
    async chuanBi(signal) {
      if (!renderer.extensions.has('KHR_parallel_shader_compile')) return;
      const target = renderer.getRenderTarget();
      let compiling;
      try {
        renderer.setRenderTarget(scenePass.target ?? composer.readBuffer);
        compiling = renderer.compileAsync(canh, camera);
      } finally {
        renderer.setRenderTarget(target);
      }
      await compiling;
      signal.throwIfAborted();
    },
    capNhatTia(sunDir, manh) {
      tam.copy(camera.position).addScaledVector(sunDir, 3000).project(camera);
      const truoc = -camera.matrixWorld.elements[8] * sunDir.x - camera.matrixWorld.elements[9] * sunDir.y - camera.matrixWorld.elements[10] * sunDir.z;
      tia.uniforms.uSun.value.set(tam.x * 0.5 + 0.5, tam.y * 0.5 + 0.5);
      const trongKhung = Math.max(
        0,
        1 - Math.max(0, Math.max(Math.abs(tam.x), Math.abs(tam.y)) - 1.0) * 1.5,
      );
      tia.uniforms.uManh.value = manh * Math.max(0, truoc) * trongKhung;
    },
    datKichThuoc(w2, h2) {
      composer.setSize(w2, h2);
      bloom.setSize(Math.ceil(w2 / 2), Math.ceil(h2 / 2));
    },
  };
}
