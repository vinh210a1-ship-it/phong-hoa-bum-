// Trang xem thử Cổng Triều: nút bấm, lời dẫn, đo khung hình. Phần dựng cảnh nằm ở canh-cong.js (game cũng dùng file đó).
import * as THREE from 'three';
import { dungCanh } from './canh-cong.js';
import { tenCard } from './chan-doan.js';
import { taoTuChinh } from './tu-chinh.js';

const $ = id => document.getElementById(id), ts = new URLSearchParams(location.search), cho = g => new Promise(r => setTimeout(r, g * 1000));
const MUC = ['thap', 'vua', 'cao'], TEN_MUC = { thap: 'Điện thoại', vua: 'Vừa', cao: 'Cao' };
let cl = ts.get('cl') || (() => { try { return localStorage.getItem('ct:cl'); } catch (e) { return null; } })() || (matchMedia('(pointer: coarse)').matches ? 'thap' : 'vua'); if (!MUC.includes(cl)) cl = 'vua';
window.__mau = { san: false, loi: null };

const LOI = { dau: 'Mưa ở đây chưa từng đổi chiều. Bá tước đứng chờ một đứa bé.', uong: 'Bá tước uống Thuốc Hồi Âm…', dung: 'Mưa khựng lại.', bong: 'Rỉ bong ra từng mảng.', trong: 'Kính mắt ông trong lại.', xuong: 'Mưa đổi chiều.' };
const loi = t => { $('loi').textContent = t || ''; };
let canh = null, dangDien = false, daUong = false;
const veGoc = () => document.querySelectorAll('[data-goc]').forEach(b => b.setAttribute('aria-pressed', b.dataset.goc === canh.goc));
const MUA = { len: 'Mưa bay lên', dung: 'Mưa đứng yên', xuong: 'Mưa rơi xuống' };
const datMua = t => { canh.mua.dat(t); $('nMua').querySelector('span').textContent = MUA[t]; };

async function dien() { // đưa thuốc: ông uống, mưa khựng lại, rỉ bong ra, kính trong lại, rồi mưa đổi chiều (phần 3b của truyện)
	if (dangDien) return; dangDien = true; $('nChinh').disabled = true; document.body.classList.add('dang-dien');
	if (daUong) { canh.datLai(); datMua('len'); loi(LOI.dau); daUong = false; $('nChinh').textContent = 'Đưa Thuốc Hồi Âm'; await canh.den('xa', 1.6); veGoc(); }
	else { await canh.uongThuoc({ bao: b => { if (LOI[b]) loi(LOI[b]); if (b === 'dung' || b === 'xuong') datMua(b); veGoc(); } }); veGoc(); daUong = true; $('nChinh').textContent = 'Xem lại từ đầu'; }
	$('nChinh').disabled = false; dangDien = false; document.body.classList.remove('dang-dien');
}

async function bat() {
	canh = await dungCanh($('khung'), { cl, giuKhung: ts.has('chup'), tienDo: (t, p) => { $('ttTai').textContent = t; $('thanhTai').style.width = Math.round(p * 100) + '%'; } });
	const card = tenCard(canh.renderer); $('card').textContent = card.gon; if (/Intel|UHD|Iris/i.test(card.gon)) $('goc').querySelector('.meo').textContent = 'Máy đang chạy card Intel. Mở link này bằng Edge sẽ mượt hơn.';
	const chinh = cl === 'thap' && !ts.has('chup') ? taoTuChinh({ mucTieu: 30, datTiLe: canh.datTiLe, sanToiThieu: 0.6 }) : null;
	let chay = !ts.has('chup'), dem = 0, tDo = performance.now(); const dongHo = new THREE.Timer(); dongHo.connect(document);
	const vong = () => { if (!chay) return; requestAnimationFrame(vong); dongHo.update(); const dt = dongHo.getDelta(); canh.capNhat(Math.min(dt, 0.1)); canh.ve(); if (chinh) chinh.khung(dt);
		dem++; const n = performance.now(); if (n - tDo > 1000) { $('fps').textContent = Math.round(dem * 1000 / (n - tDo)) + ' khung/giây'; dem = 0; tDo = n; } };
	addEventListener('resize', () => canh.kichThuoc());
	canh.renderer.domElement.addEventListener('webglcontextlost', () => { chay = false; $('man').classList.remove('xong'); $('ray').hidden = true; const b = document.createElement('button'); b.type = 'button'; b.textContent = 'Mở lại cảnh'; b.onclick = () => location.reload(); $('ttTai').replaceChildren('Card đồ họa của máy vừa bị ngắt giữa chừng.', document.createElement('br'), b); });
	document.querySelectorAll('[data-goc]').forEach(b => b.addEventListener('click', () => { if (dangDien) return; canh.den(b.dataset.goc, 2.2); veGoc(); }));
	$('nMua').addEventListener('click', () => { if (!dangDien) datMua({ len: 'dung', dung: 'xuong', xuong: 'len' }[canh.mua.S.ten]); });
	$('nChinh').addEventListener('click', dien); loi(LOI.dau); veGoc();
	Object.assign(window.__mau, { noiBo: { THREE, ...canh }, thongTin: () => ({ ve: canh.renderer.info.render.calls, tam: canh.renderer.info.render.triangles }),
		async ve({ ten, goc = 'xa', cam, nhin, fov, t = 12, mua = 'len', giay = 0, ri = 1, net = 'choDoi', mat = false, trong = 0, dien = 0, noi = false, dai = false, cui = false, anh = '' } = {}) { // chụp thử: đặt mọi thứ ở một thời điểm rồi vẽ một khung
			const t0 = performance.now(); canh.den(goc, 0); if (cam) { canh.camera.position.set(...cam); canh.dk.target.set(...nhin); canh.camera.fov = fov || 47; canh.camera.updateProjectionMatrix(); canh.camera.lookAt(...nhin); }
			canh.datLai(); canh.datRi(ri); canh.datTrong(trong); canh.ferro.userData.net(net, true); canh.nhin(mat ? 'mat' : null); canh.ferro.userData.daiMagie(dai); canh.ferro.userData.noi(noi); canh.ferro.userData.cui(cui); canh.mua.dat('len', true); canh.mua.U.uDi.value = 40; canh.mua.dat(mua); for (let i = 0; i < giay * 30; i++) canh.mua.khung(1 / 30); canh.datGio(t); if (dien) { canh.uongThuoc({ bay: false }); for (let i = 0; i < dien * 30; i++) { canh.capNhat(1 / 30); await null; await null; await null; } } else for (let i = 0; i < 40; i++) canh.ferro.userData.khung(1 / 30, canh.camera); if (anh) { canh.mua.mua.visible = canh.mua.gon.visible = false; canh.ferro.visible = anh !== 'trong'; canh.hauKy.mau.uniforms.uHat.value = 0; canh.renderer.shadowMap.needsUpdate = true; } canh.camera.updateMatrixWorld(); canh.capNhat(0); if (cam) canh.camera.lookAt(...nhin); canh.camera.updateMatrixWorld(); canh.ve(); return Math.round(performance.now() - t0); } });
	window.__mau.san = true; $('man').classList.add('xong'); vong();
}
$('nChatLuong').querySelector('span').textContent = TEN_MUC[cl];
$('nChatLuong').addEventListener('click', () => { const m = MUC[(MUC.indexOf(cl) + 1) % 3]; let nho = false; try { localStorage.setItem('ct:cl', m); nho = localStorage.getItem('ct:cl') === m; } catch (e) { /* máy không cho nhớ */ } if (nho && !ts.has('cl')) return location.reload(); const u = new URL(location.href); u.searchParams.set('cl', m); location.href = u; });
{ const n = $('nToan'), g = document.documentElement; n.hidden = !document.fullscreenEnabled; n.addEventListener('click', () => { const h = document.fullscreenElement ? document.exitFullscreen() : g.requestFullscreen(); h && h.catch && h.catch(() => { n.hidden = true; }); }); document.addEventListener('fullscreenchange', () => { const t = !!document.fullscreenElement; n.setAttribute('aria-pressed', t); n.querySelector('span').textContent = t ? 'Thu nhỏ' : 'Toàn màn hình'; }); }
bat().catch(e => { console.error(e); window.__mau.loi = String(e && e.stack || e); $('ttTai').textContent = 'Máy này không mở được cảnh 3D: ' + (e && e.message || e); });
