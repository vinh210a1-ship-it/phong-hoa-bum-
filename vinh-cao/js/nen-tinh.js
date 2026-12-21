// Khi dừng bay, tô nền đá và kiến trúc ở độ phân giải cao một lần.
// Lưu cả độ sâu để thác, mưa, sinh vật và người chơi vẫn bị che đúng phía.
// Máy quay của Water dùng lớp 0, máy chính dùng 0+1, nền riêng dùng 2.
import * as THREE from 'three';

export function taoNenTinh(renderer, scene, camera) {
  const meshes = [],
    leaves = [];
  const pos = new THREE.Vector3(),
    rot = new THREE.Quaternion();
  let valid = false,
    still = 0,
    factor = 1;
  const target = new THREE.WebGLRenderTarget(1, 1, {
    type: THREE.HalfFloatType,
    depthTexture: new THREE.DepthTexture(1, 1, THREE.UnsignedIntType),
  });
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      colorMap: { value: target.texture },
      depthMap: { value: target.depthTexture },
      tap: { value: new THREE.Vector2() },
    },
    vertexShader: `
      varying vec2 uv0;
      void main(){
        uv0 = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }`,
    fragmentShader: `
      uniform sampler2D colorMap, depthMap;
      uniform vec2 tap;
      varying vec2 uv0;
      void main(){
        vec2 a = uv0 - tap, b = uv0 + tap;
        vec4 z = vec4(texture2D(depthMap,a).r, texture2D(depthMap,b).r,
                      texture2D(depthMap,vec2(a.x,b.y)).r, texture2D(depthMap,vec2(b.x,a.y)).r);
        float front = min(min(z.r,z.g),min(z.b,z.a));
        if(front >= 1.0) discard;
        // Nền nhân alpha sẵn (vùng trống màu đen); lọc tuyến tính gộp bốn mẫu.
        vec4 color = texture2D(colorMap,uv0);
        if(color.a < 0.01) discard;
        gl_FragDepth = front;
        gl_FragColor = color;
      }`,
    blending: THREE.CustomBlending,
    blendSrc: THREE.OneFactor,
    blendDst: THREE.OneMinusSrcAlphaFactor,
    depthWrite: true,
    depthTest: true,
    toneMapped: false,
  });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat);
  quad.layers.set(1);
  quad.visible = false;
  quad.frustumCulled = false;
  quad.renderOrder = -800;
  scene.add(quad);

  function add(object) {
    scene.add(object);
    object.traverse((m) => {
      if (m.isMesh && !m.material.transparent && !m.userData.dong) {
        m.layers.enable(2);
        if (m.userData.tanLa) leaves.push(m);
        else meshes.push(m);
      }
    });
  }
  function showOriginal(on) {
    for (const m of leaves) {
      if (on || !m.layers.isEnabled(2)) m.layers.enable(0);
      else m.layers.disable(0);
    }
    for (const mesh of meshes) {
      if (on) mesh.layers.enable(0);
      else mesh.layers.disable(0);
    }
  }
  function invalidate() {
    if (valid) showOriginal(true);
    quad.visible = valid = false;
    still = 0;
  }
  function capture() {
    const old = renderer.getRenderTarget();
    const mask = camera.layers.mask;
    const clear = renderer.getClearAlpha();
    const { width, height } = renderer.domElement;
    target.setSize(width * factor, height * factor);
    mat.uniforms.tap.value.set(((factor - 1) * 0.25) / width, ((factor - 1) * 0.25) / height);
    // Giữ các tán cây gần máy quay chuyển động. Lá ở xa nhỏ hơn một
    // điểm ảnh, lấy bốn mẫu cùng cây cầu để tránh nhấp nháy.
    for (const mesh of leaves) {
      const ball = mesh.boundingSphere;
      if (ball.distanceToPoint(camera.position) < 45) mesh.layers.disable(2);
      else mesh.layers.enable(2);
    }
    scene.traverse((o) => {
      if (o.isLight) o.layers.enable(2);
    });
    try {
      camera.layers.set(2);
      renderer.setClearAlpha(0);
      renderer.setRenderTarget(target);
      renderer.render(scene, camera);
    } finally {
      renderer.setRenderTarget(old);
      renderer.setClearAlpha(clear);
      camera.layers.mask = mask;
    }
    showOriginal(false);
    quad.visible = valid = true;
  }
  return {
    add,
    invalidate,
    resize(budget) {
      invalidate();
      const { width: w, height: h } = renderer.domElement;
      factor = 4 * w * h <= budget && Math.max(w, h) * 2 <= renderer.capabilities.maxTextureSize ? 2 : 1;
    },
    reflect(fn) {
      if (!valid) return fn();
      showOriginal(true);
      try {
        return fn();
      } finally {
        showOriginal(false);
      }
    },
    update(dt) {
      if (
        pos.distanceToSquared(camera.position) > 1e-6 ||
        1 - Math.abs(rot.dot(camera.quaternion)) > 1e-10
      ) {
        invalidate();
        pos.copy(camera.position);
        rot.copy(camera.quaternion);
      } else if (!valid && (still += dt) > 0.2 && !renderer.shadowMap.needsUpdate) {
        capture();
      }
    },
    dispose() {
      invalidate();
      scene.remove(quad);
      target.dispose();
      quad.geometry.dispose();
      mat.dispose();
    },
  };
}
