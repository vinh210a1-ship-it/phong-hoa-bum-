import { CatmullRomCurve3, Vector3 } from 'three';

// Mỗi dòng là vị trí máy quay và điểm ngắm sau 3 giây.
// Cả chuyến đi chỉ đổi máy quay của rừng, không di chuyển người chơi.
const moc = [
  [5, 7, 27, 5, 11.55, -17],
  [3, 3.4, 20, 5, 5.3, -13],
  [4, 1.65, 12, 7, 1.85, -10],
  [9, 3.9, 6, 16, 7, -12],
  [12, 9.5, 1, 21, 12.3, -16],
  [14, 13.2, -6.5, 21, 13, -16],
  [11.5, 14, -9, 19, 13.3, -18],
  [7, 13.7, -10.2, 6, 15.5, -22],
  [3.3, 11, -16, 3.7, 13.1, -31],
  [3.1, 8, -25, 2, 6, -55],
  [1, 6, -31, -9, 8, -60],
  [-0.6, 6.5, -23, -10, 13, -43],
  [0, 8, -6, 0, 14, -34],
  [3, 7.8, 13, 5, 13, -21],
  [5, 7, 27, 5, 11.55, -17],
];
export function taoThamQuan(bay, signal) {
  const taoKhe = (i) => new CatmullRomCurve3(moc.map((p) => new Vector3().fromArray(p, i)));
  const viTri = taoKhe(0),
    mucTieu = taoKhe(3),
    diem = new Vector3();
  const nut = bay.querySelector('#vClean');
  const gioiHan = (moc.length - 1) * 3;
  let giay = 0;
  const tat = () => {
    giay = gioiHan;
  };
  const traLai = () => {
    if (bay.classList.contains('clear')) nut.click();
  };
  const ketThuc = () => {
    tat();
    traLai();
  };
  const dung = new AbortController();
  const opts = { signal: dung.signal };
  signal.addEventListener('abort', () => dung.abort(), { once: true });
  window.addEventListener(
    'keydown',
    (e) => {
      if (/^(Arrow|Key[WASDQER])/.test(e.code)) ketThuc();
    },
    opts,
  );
  bay.addEventListener(
    'pointerdown',
    (e) => {
      if (e.target !== nut) ketThuc();
    },
    opts,
  );
  bay.addEventListener('wheel', ketThuc, opts);
  nut.addEventListener('click', tat, opts);
  if (!bay.classList.contains('clear')) {
    bay.classList.add('clear');
    nut.textContent = 'Hiện bảng';
  }
  return (camera, dt) => {
    if (giay >= gioiHan) {
      dung.abort();
      traLai();
      return false;
    }
    const u = giay / gioiHan;
    viTri.getPoint(u, camera.position);
    camera.lookAt(mucTieu.getPoint(u, diem));
    giay += dt;
    return true;
  };
}
