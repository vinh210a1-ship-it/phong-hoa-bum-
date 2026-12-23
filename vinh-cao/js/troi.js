// Bầu trời: ban ngày dùng mô hình tán xạ khí quyển (Sky của three.js, có mây),
// ban đêm là vòm sao vẽ bằng shader (sao lấp lánh, dải Ngân Hà, mặt trăng có vết).
import * as THREE from 'three';
import { Sky } from 'three/addons/objects/Sky.js';
import { GLSL_NHIEU } from './chung.js';

export function taoTroi() {
	const troiNgay = new Sky();
	troiNgay.scale.setScalar(4500);
	troiNgay.material.uniforms.cloudScale.value = 0.00022;
	troiNgay.material.uniforms.cloudSpeed.value = 0.00004;
	// Chặn trần độ sáng đĩa mặt trời dưới giới hạn số thực 16 bit (65504), tránh thành vô cực trên vài card.
	troiNgay.material.fragmentShader = troiNgay.material.fragmentShader.replace('gl_FragColor = vec4( texColor, 1.0 );', 'gl_FragColor = vec4( clamp( texColor, 0.0, 30000.0 ), 1.0 );');

	const uTrang = { value: new THREE.Vector3(0, 0.4, -1).normalize() };
	const uThoiGian = { value: 0 };
	const troiDem = new THREE.Mesh(new THREE.SphereGeometry(4400, 64, 32), new THREE.ShaderMaterial({
		uniforms: { uTrang, uThoiGian },
		vertexShader: /* glsl */`
			varying vec3 vDir;
			void main(){ vDir = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }`,
		fragmentShader: /* glsl */`
			uniform vec3 uTrang; uniform float uThoiGian;
			varying vec3 vDir;
			${GLSL_NHIEU}
			float hash13(vec3 p3){ p3 = fract(p3 * 0.1031); p3 += dot(p3, p3.zyx + 31.32); return fract((p3.x + p3.y) * p3.z); }
			void main(){
				vec3 d = normalize(vDir);
				float h = d.y;
				vec3 dinh = vec3(0.0025, 0.005, 0.016);
				vec3 chan = vec3(0.018, 0.035, 0.055);
				vec3 c = mix(chan, dinh, pow(clamp(h, 0.0, 1.0), 0.45));
				// dải Ngân Hà
				vec3 trucNH = normalize(vec3(0.3, 0.55, 0.78));
				float bangX = dot(d, trucNH) / 0.16;
				float bang = exp(-bangX * bangX);
				float nhNoise = nh_fbm(d * 7.0, 5) * 0.5 + 0.5;
				c += vec3(0.05, 0.055, 0.075) * bang * smoothstep(0.35, 0.85, nhNoise) * 0.9;
				// sao
				vec3 p = d * 160.0;
				vec3 o = floor(p);
				float sao = 0.0;
				for (int i = 0; i < 2; i++){
					vec3 cell = o + vec3(float(i) * 0.0);
					float r = hash13(cell);
					if (r > 0.962 - bang * 0.03){
						vec3 tam = cell + 0.5 + (vec3(hash13(cell + 1.7), hash13(cell + 3.1), hash13(cell + 5.3)) - 0.5) * 0.5;
						float kc = length(p - tam);
						float sang = pow(hash13(cell + 9.1), 3.0) * 4.0 + 0.4;
						float nhap = 0.7 + 0.3 * sin(uThoiGian * (2.0 + r * 5.0) + r * 100.0);
						sao += smoothstep(0.32, 0.0, kc) * sang * nhap;
					}
				}
				c += vec3(0.85, 0.9, 1.0) * sao * smoothstep(0.0, 0.12, h);
				// mặt trăng và quầng
				float mm = dot(d, normalize(uTrang));
				c += vec3(0.16, 0.22, 0.34) * pow(max(mm, 0.0), 90.0) * 1.4 + vec3(0.03, 0.045, 0.07) * pow(max(mm, 0.0), 10.0);
				float dia = smoothstep(0.99962, 0.99972, mm);
				vec3 tangent = normalize(cross(uTrang, vec3(0.0, 1.0, 0.0)));
				vec3 bit = cross(tangent, normalize(uTrang));
				vec2 q = vec2(dot(d, tangent), dot(d, bit)) * 40.0;
				float vet = nh_fbm(vec3(q * 2.0, 1.0), 4);
				c += vec3(2.2, 2.3, 2.5) * dia * (0.78 + 0.35 * vet);
				// dưới chân trời tối dần (mặt nước lo phần phản chiếu)
				c *= smoothstep(-0.25, 0.02, h) * 0.85 + 0.15;
				gl_FragColor = vec4(c, 1.0);
			}`,
		side: THREE.BackSide, depthWrite: false
	}));
	troiDem.frustumCulled = false;

	return { troiNgay, troiDem, uTrang, uThoiGian };
}

// Ảnh môi trường (để kim loại, kính, nước có cái để phản chiếu): chụp bầu trời vào một khối lập phương.
export function chupMoiTruong(renderer, pmrem, troi, laDem, mauDuoi) {
	const canh = new THREE.Scene();
	const vat = laDem ? troi.troiDem : troi.troiNgay;
	const chaCu = vat.parent;
	canh.add(vat);
	const san = new THREE.Mesh(new THREE.CircleGeometry(4000, 32).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: mauDuoi }));
	san.position.y = -30;
	canh.add(san);
	const rt = pmrem.fromScene(canh, 0.02, 1, 9000, { size: 256 });
	if (chaCu) chaCu.add(vat);
	san.geometry.dispose(); san.material.dispose();
	return rt;
}
