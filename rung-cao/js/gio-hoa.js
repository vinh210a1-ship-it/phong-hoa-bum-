import * as T from 'three';
import { taoNgauNhien } from '../../vinh-cao/js/chung.js';

// Luồng gió nhỏ nâng hai dải cánh hoa từ mặt hồ tới mẫu vật. Một lượt vẽ cho cả đàn.
export function taoGioHoa(canh, thap, tam) {
  const nn = taoNgauNhien(642),
    so = thap ? 72 : 142;
  const hinh = new T.BufferGeometry();
  hinh.setAttribute(
    'position',
    new T.Float32BufferAttribute(
      [0, -0.95, 0, -0.52, 0.04, 0.18, -0.36, 0.83, 0.18, 0, 0.72, 0, 0.35, 0.88, 0.18, 0.54, 0.06, 0.18],
      3,
    ),
  );
  hinh.setIndex([0, 3, 1, 1, 3, 2, 0, 5, 3, 5, 4, 3]);
  const chat = new T.MeshBasicMaterial({ side: T.DoubleSide });
  const hoa = new T.InstancedMesh(hinh, chat, so);
  hoa.position.set(tam.x, 0, tam.z);
  hoa.layers.set(1);
  hoa.boundingSphere = new T.Sphere(new T.Vector3(0, 8, 0), 12);
  hoa.instanceMatrix.setUsage(T.DynamicDrawUsage);
  const mau = [0xff7aa2, 0xffbaca, 0xffecba, 0xf95896].map((v) => new T.Color(v));
  const hat = Array.from({ length: so }, (_, i) => {
    hoa.setColorAt(i, mau[i % 4]);
    return {
      lech: nn(),
      pha: (i % 2) * Math.PI + nn.khoang(-0.5, 0.5),
      r: nn.khoang(0.62, 1.43),
      co: nn.khoang(0.073, 0.19),
    };
  });
  canh.add(hoa);
  const canhHoa = new T.Object3D();
  return (t, dem, conMau) => {
    hoa.visible = conMau;
    if (!conMau) return;
    chat.color.setScalar(dem ? 1.6 : 2.02);
    hat.forEach(({ lech, pha, r, co }, i) => {
      const u = (lech + t * 0.087) % 1,
        a = pha + u * 8.7 + t * 0.26,
        d = (5.4 - 3.1 * u) * r;
      canhHoa.position.set(Math.cos(a) * d, 0.2 + 15.1 * u, Math.sin(a) * d);
      canhHoa.rotation.set(1.2 * Math.cos(t * 1.8 + i), a + i * 0.7, a * 0.6 - t);
      canhHoa.scale.setScalar(co * Math.min(1, u * 9, (1 - u) * 7));
      canhHoa.updateMatrix();
      hoa.setMatrixAt(i, canhHoa.matrix);
    });
    hoa.instanceMatrix.needsUpdate = true;
  };
}
