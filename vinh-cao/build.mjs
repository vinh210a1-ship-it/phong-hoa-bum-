import { rolldown } from 'rolldown';
const b = await rolldown({ input: 'game/vinh-cao/js/main.js' });
await b.write({ format: 'iife', file: 'game/vinh-cao/canh.js', minify: true });
await b.close();
