// Đàn chim bay vòng quanh đảo nổi: thân + hai cánh, cánh vỗ trong shader.
import * as THREE from 'three';
import { taoNgauNhien, CHUNG } from './chung.js';

export function taoDanChim(tam, so = 26) {
	const vi = [
		0, 0, 0.55, 0.12, 0, -0.35, -0.12, 0, -0.35, // thân
		0.1, 0, 0.12, 1.25, 0.06, -0.05, 0.1, 0, -0.22, // cánh phải
		-0.1, 0, 0.12, -0.1, 0, -0.22, -1.25, 0.06, -0.05 // cánh trái
	];
	const canh = [0, 0, 0, 0, 1, 0, 0, 0, 1];
	const g = new THREE.BufferGeometry();
	g.setAttribute('position', new THREE.Float32BufferAttribute(vi, 3));
	g.setAttribute('aCanh', new THREE.Float32BufferAttribute(canh, 1));
	g.computeVertexNormals();
	const mat = new THREE.MeshStandardMaterial({ color: 0x1b1714, roughness: 0.9, side: THREE.DoubleSide });
	mat.onBeforeCompile = (s) => {
		Object.assign(s.uniforms, CHUNG);
		s.vertexShader = s.vertexShader
			.replace('#include <common>', '#include <common>\nattribute float aCanh; uniform float uTime;')
			.replace('#include <begin_vertex>', `#include <begin_vertex>
				float pha = 0.0;
				#ifdef USE_INSTANCING
				pha = instanceMatrix[3].x * 0.7 + instanceMatrix[3].z * 0.3;
				#endif
				transformed.y += sin(uTime * 9.0 + pha) * 0.75 * aCanh;`);
	};
	const im = new THREE.InstancedMesh(g, mat, so);
	im.frustumCulled = false;
	const nn = taoNgauNhien(41);
	const chim = [];
	for (let i = 0; i < so; i++) chim.push({ r: nn.khoang(25, 70), cao: nn.khoang(-8, 30), toc: nn.khoang(0.08, 0.16) * (nn() < 0.5 ? 1 : -1), pha: nn() * Math.PI * 2, co: nn.khoang(1.1, 1.6), lac: nn() * 10 });
	const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), s = new THREE.Vector3();
	im.userData.capNhat = (t) => {
		chim.forEach((c, i) => {
			const a = c.pha + t * c.toc;
			p.set(tam.x + Math.cos(a) * c.r, tam.y + c.cao + Math.sin(t * 0.5 + c.lac) * 3, tam.z + Math.sin(a) * c.r);
			const huong = Math.atan2(-Math.sin(a) * Math.sign(c.toc), Math.cos(a) * Math.sign(c.toc));
			q.setFromEuler(new THREE.Euler(0, huong, Math.sign(c.toc) * 0.3));
			s.setScalar(c.co);
			m4.compose(p, q, s);
			im.setMatrixAt(i, m4);
		});
		im.instanceMatrix.needsUpdate = true;
	};
	return im;
}
