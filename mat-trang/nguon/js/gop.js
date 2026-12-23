// Gộp các khối đứng yên dùng chung chất liệu thành một khối, để card đồ họa vẽ ít lượt hơn.
// Nhánh nào có chuyển động thì đặt userData.dong = true, hàm này sẽ để nguyên.
import * as THREE from 'three';

export function gopTinh(nhom) {
	nhom.updateMatrixWorld(true);
	const nguoc = nhom.matrixWorld.clone().invert(), thung = new Map(), bo = [];
	const khong = o => o.material.transparent || Array.isArray(o.material) || o.geometry.attributes.aTinh || o.geometry.morphAttributes.position || o.userData.giu;
	const di = o => {
		if (o.userData.dong || o.visible === false) return;
		if (o.isMesh && !khong(o)) {
			const k = [o.material.uuid, o.castShadow, o.receiveShadow, o.layers.mask].join('|');
			if (!thung.has(k)) thung.set(k, { mau: o, ds: [] });
			const T = nguoc.clone().multiply(o.matrixWorld);
			if (o.isInstancedMesh) { const m = new THREE.Matrix4(); for (let i = 0; i < o.count; i++) { o.getMatrixAt(i, m); thung.get(k).ds.push([o.geometry, T.clone().multiply(m)]); } }
			else thung.get(k).ds.push([o.geometry, T]);
			bo.push(o);
		}
		o.children.slice().forEach(di);
	};
	nhom.children.slice().forEach(di);
	for (const { mau, ds } of thung.values()) {
		let nD = 0, nC = 0;
		for (const [g] of ds) { nD += g.attributes.position.count; nC += g.index ? g.index.count : g.attributes.position.count; }
		const P = new Float32Array(nD * 3), N = new Float32Array(nD * 3), U = new Float32Array(nD * 2), C = nD > 65535 ? new Uint32Array(nC) : new Uint16Array(nC);
		const v = new THREE.Vector3(), nm = new THREE.Matrix3(); let d = 0, c = 0;
		for (const [g, m] of ds) {
			const p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv; nm.getNormalMatrix(m);
			for (let i = 0; i < p.count; i++) {
				v.fromBufferAttribute(p, i).applyMatrix4(m).toArray(P, (d + i) * 3);
				if (n) v.fromBufferAttribute(n, i).applyMatrix3(nm).normalize().toArray(N, (d + i) * 3);
				if (u) { U[(d + i) * 2] = u.getX(i); U[(d + i) * 2 + 1] = u.getY(i); }
			}
			const lat = m.determinant() < 0, so = g.index ? g.index.count : p.count, lay = g.index ? i => g.index.getX(i) : i => i;
			for (let i = 0; i < so; i += 3) { C[c + i] = d + lay(i); C[c + i + 1] = d + lay(i + (lat ? 2 : 1)); C[c + i + 2] = d + lay(i + (lat ? 1 : 2)); }
			d += p.count; c += so;
		}
		const g = new THREE.BufferGeometry();
		g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.BufferAttribute(U, 2)); g.setIndex(new THREE.BufferAttribute(C, 1));
		const m = new THREE.Mesh(g, mau.material); m.castShadow = mau.castShadow; m.receiveShadow = mau.receiveShadow; m.layers.mask = mau.layers.mask; m.renderOrder = mau.renderOrder;
		nhom.add(m);
	}
	for (const o of bo) { if (o.children.length) { const t = new THREE.Group(); t.position.copy(o.position); t.quaternion.copy(o.quaternion); t.scale.copy(o.scale); t.userData = o.userData; o.children.slice().forEach(c => t.add(c)); o.parent.add(t); } o.removeFromParent(); if (o.isInstancedMesh) o.dispose(); }
	// bỏ các nhóm rỗng
	const don = o => { o.children.slice().forEach(don); if (o !== nhom && o.isGroup && !o.children.length && !o.userData.dong) o.removeFromParent(); };
	don(nhom);
	return nhom;
}
