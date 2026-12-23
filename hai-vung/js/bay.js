import { CatmullRomCurve3, Vector3 } from 'three';
const thanh = [
  [0, 22, 40, 0, 26.68, -12],
  [-2, 19, 31, -9, 22, 0],
  [-7, 17, 24, -18, 21, 0],
  [-7.8, 21, 15, -18.5, 25, 0],
  [-8, 30, 9, -21, 27, -7],
  [-7, 36, 4, -21, 34, -7],
  [-2, 36, -1, -10, 31, -26],
  [5, 33, -6, 12, 26, -37],
  [13, 28, -16, 31, 23, -48],
  [18, 24, -12, 30, 20, -47],
  [15.6, 21.2, 2, 13, 23, -23],
  [12.4, 21, 16, 6, 24, -17],
  [3, 22, 29, 0, 28, -12],
  [0, 22, 40, 0, 26.68, -12],
];
const sau = [
  [0, 8, 40, 0, 12.46, 3],
  [-2, 9, 35, -5, 12, 6],
  [-4, 10, 30, -11, 12, 17],
  [-4, 11, 25, -10, 13, 12],
  [0, 10, 21, 0, 15, 3],
  [5, 9, 20, 9, 9, 10],
  [6, 9, 14, 10, 9, 4],
  [4, 10, 11, 0, 14, 3],
  [1, 9, 9, 0, 11, 1],
  [0, 8, 3, -4, 9, -18],
  [-3, 7, 10, -9, 11, 0],
  [-2, 10, 19, -4, 17, -7],
  [-1, 11, 31, 0, 19, 1],
  [0, 8, 40, 0, 12.46, 3],
];
export function taoHanhTrinh(bay, signal, deep) {
  const data = deep ? sau : thanh;
  const path = (i) => new CatmullRomCurve3(data.map((p) => new Vector3().fromArray(p, i)));
  const eye = path(0),
    look = path(3),
    target = new Vector3();
  const btn = bay.querySelector('#vClean'),
    duration = (data.length - 1) * 3;
  let time = 0;
  const stop = () => {
    time = duration;
  };
  const quit = () => {
    stop();
    if (bay.classList.contains('clear')) btn.click();
  };
  const abort = new AbortController(),
    opts = { signal: abort.signal };
  signal.addEventListener('abort', () => abort.abort(), { once: true });
  if (!bay.classList.contains('clear')) btn.click();
  window.addEventListener(
    'keydown',
    (e) => {
      if (/^(Arrow|Key[WASDQER])/.test(e.code)) quit();
    },
    opts,
  );
  bay.addEventListener(
    'pointerdown',
    (e) => {
      if (e.target !== btn) quit();
    },
    opts,
  );
  bay.addEventListener('wheel', quit, opts);
  btn.addEventListener('click', stop, opts);
  return (cam, dt) => {
    if (time >= duration) {
      abort.abort();
      quit();
      return false;
    }
    const u = time / duration;
    eye.getPoint(u, cam.position);
    cam.lookAt(look.getPoint(u, target));
    time += dt;
    return true;
  };
}
