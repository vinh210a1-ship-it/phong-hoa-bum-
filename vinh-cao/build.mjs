// Từ thư mục có node_modules của dự án, chạy node <game>/rung-cao/build.mjs.
import { createRequire } from 'node:module';
import { pathToFileURL, fileURLToPath } from 'node:url';
import path from 'node:path';
const require = createRequire(path.resolve('package.json'));
const { rolldown } = await import(pathToFileURL(require.resolve('rolldown')));
const folder = fileURLToPath(new URL('.', import.meta.url));
const b = await rolldown({
  input: path.join(folder, 'js/main.js'),
  plugins: [
    {
      name: 'three-local',
      // Bỏ khoảng trắng thừa do các chuỗi GLSL nhiều dòng để lại trong gói.
      generateBundle(_, bundles) {
        for (const b of Object.values(bundles)) {
          if (b.type === 'chunk') b.code = b.code.replace(/[ \t]+(?=\r?\n)/g, '').replace(/^ +(?=\t)/gm, '');
        }
      },
      resolveId(id) {
        if (id === 'three') return path.join(path.dirname(require.resolve('three')), 'three.module.js');
        if (id.startsWith('three/addons/')) return require.resolve(id);
      },
    },
  ],
});
try {
  await b.write({ format: 'iife', file: path.join(folder, 'canh.js'), minify: true });
} finally {
  await b.close();
}
