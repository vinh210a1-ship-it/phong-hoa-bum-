// Tiếng động tổng hợp bằng Web Audio, không cần file âm thanh. Chỉ kêu sau khi người xem bấm một nút (trình duyệt bắt buộc vậy).
export function taoTieng(bat = true, khiDoi = () => {}) {
	let ac = null, ra = null, vang = null, nen = null;
	const mo = () => {
		if (!bat) return false;
		if (!ac) {
			const A = window.AudioContext || window.webkitAudioContext; if (!A) return false;
			ac = new A(); ra = ac.createGain(); ra.gain.value = 0.55; const nen_ = ac.createDynamicsCompressor(); ra.connect(nen_); nen_.connect(ac.destination);
			// tiếng vọng: hai đường trễ, mỗi vòng nhỏ dần và đục dần
			vang = ac.createGain(); vang.gain.value = 0.5;
			for (const [tre, hoi] of [[0.31, 0.52], [0.47, 0.44]]) { const d = ac.createDelay(1), g = ac.createGain(), l = ac.createBiquadFilter(); d.delayTime.value = tre; g.gain.value = hoi; l.type = 'lowpass'; l.frequency.value = 2600; vang.connect(d); d.connect(l); l.connect(g); g.connect(d); g.connect(ra); }
		}
		if (ac.state === 'suspended') ac.resume();
		return true;
	};
	const am = (tan, dai, to, kieu = 'sine', o = {}) => {
		if (!mo()) return; const t = ac.currentTime + (o.tre || 0), n = ac.createOscillator(), g = ac.createGain();
		n.type = kieu; n.frequency.setValueAtTime(tan, t); if (o.toi) n.frequency.exponentialRampToValueAtTime(o.toi, t + dai * (o.nhanh || 1));
		g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(to, t + (o.len || 0.006)); g.gain.exponentialRampToValueAtTime(0.0001, t + dai);
		n.connect(g); g.connect(ra); if (o.vang !== false) g.connect(vang); n.start(t); n.stop(t + dai + 0.05);
	};
	const rao = (dai, to, tan, q = 1, o = {}) => {
		if (!mo()) return; const t = ac.currentTime + (o.tre || 0), n = Math.floor(ac.sampleRate * dai), b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2.2);
		const s = ac.createBufferSource(), l = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = b; l.type = 'bandpass'; l.Q.value = q; l.frequency.setValueAtTime(tan, t); if (o.toi) l.frequency.exponentialRampToValueAtTime(o.toi, t + dai); g.gain.value = to; s.connect(l); l.connect(g); g.connect(ra); g.connect(vang); s.start(t);
	};
	const NGU = [0, 2, 4, 7, 9]; // năm cung
	return {
		get bat() { return bat; },
		dat(v) { bat = v; khiDoi(v); if (!v && ac) ac.suspend(); else if (v) { mo(); this.nen(); } },
		nen() { // nền: ba nốt trầm, to nhỏ chậm như thở
			if (nen || !mo()) return; nen = ac.createGain(); nen.gain.value = 0; nen.gain.linearRampToValueAtTime(0.055, ac.currentTime + 4); const l = ac.createBiquadFilter(); l.type = 'lowpass'; l.frequency.value = 520; nen.connect(l); l.connect(ra);
			for (const [f, k] of [[98, 0.07], [146.8, 0.045], [220.4, 0.06], [293.7, 0.031]]) { const n = ac.createOscillator(), g = ac.createGain(), m = ac.createOscillator(), h = ac.createGain(); n.type = 'triangle'; n.frequency.value = f; g.gain.value = 0.5; m.frequency.value = k; h.gain.value = 0.42; m.connect(h); h.connect(g.gain); n.connect(g); g.connect(nen); n.start(); m.start(); }
		},
		tha() { rao(0.25, 0.25, 900, 3); am(180, 0.3, 0.16, 'triangle', { toi: 110 }); },
		cham() { rao(0.9, 0.55, 1400, 0.8, { toi: 300 }); am(150, 1.4, 0.4, 'sine', { toi: 44 }); am(523, 2.2, 0.10, 'sine', { tre: 0.08 }); },
		bac(i) { const f = 261.63 * Math.pow(2, (NGU[i % 5] + 12 * Math.floor(i / 5)) / 12); am(f, 1.5, 0.13); am(f * 2.76, 0.7, 0.035); am(f * 5.4, 0.25, 0.015); },
		no() { [0, 4, 7, 12, 16].forEach((n, i) => am(523.25 * Math.pow(2, n / 12), 2.6, 0.08, 'sine', { tre: i * 0.11 })); },
		nhay() { am(120, 0.22, 0.12, 'sine', { toi: 190, vang: false }); },
		dap(i) { rao(0.09, 0.10, 500, 1); am(392 * Math.pow(2, NGU[i % 5] / 12), 0.8, 0.055); },
		nhat() { for (let i = 0; i < 12; i++) am(1046.5 * Math.pow(2, (NGU[i % 5] + 12 * Math.floor(i / 5)) / 12), 0.9, 0.05, 'sine', { tre: i * 0.055 }); }
	};
}
