// Cửa vào cho game. cong-cu/dong-goi.mjs gói file này cùng mọi thứ nó cần thành một file canh.js,
// nạp bằng thẻ script thường nên chạy được cả khi bấm đúp index.html. Ai điều khiển cảnh: js/cong-trieu.js trong game.
import { dungCanh } from './canh-cong.js';
import { tenCard } from './chan-doan.js';
import { taoTuChinh } from './tu-chinh.js';

window.CongTrieu3D = { dungCanh, tenCard, taoTuChinh };
