/**
 * Sinh ảnh preview mạng xã hội ra `public/og-{locale}.png`.
 *
 * Vì sao không dùng `opengraph-image.tsx` của Next: với `output: 'export'`, Next
 * xuất ảnh thành file KHÔNG có đuôi (`out/vi/opengraph-image`). GitHub Pages
 * đoán Content-Type theo đuôi file, nên ảnh đó bị trả về dạng octet-stream và
 * trình thu thập của Facebook/LinkedIn bỏ qua. File `.png` thật trong `public/`
 * thì không dính vấn đề đó.
 *
 * Chạy lại mỗi khi đổi tên, tagline hoặc danh sách kỹ năng:
 *
 *   npm run og
 */
import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { createElement as h } from 'react';
// `next/og` không có export map cho Node thuần — trỏ thẳng file.
import { ImageResponse } from 'next/og.js';

const ROOT = process.cwd();
const LOCALES = ['vi', 'en'];

const COLORS = {
  bg: '#0a0a0a',
  fg: '#fafafa',
  muted: '#a1a1aa',
  dim: '#71717a',
  body: '#d4d4d8',
  dot: '#52525b',
};

async function render(lang) {
  const dict = JSON.parse(
    await readFile(join(ROOT, 'app/[lang]/dictionaries', `${lang}.json`), 'utf8'),
  );

  const image = new ImageResponse(
    h(
      'div',
      {
        style: {
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px 96px',
          background: COLORS.bg,
          color: COLORS.fg,
        },
      },
      h(
        'div',
        { style: { fontSize: 26, letterSpacing: 8, color: COLORS.muted } },
        dict.hero.eyebrow.toUpperCase(),
      ),
      h(
        'div',
        { style: { display: 'flex', alignItems: 'flex-end', marginTop: 16 } },
        h('div', { style: { fontSize: 128, fontWeight: 700, lineHeight: 1 } }, dict.hero.name),
        h(
          'div',
          { style: { fontSize: 128, fontWeight: 700, lineHeight: 1, color: COLORS.dot } },
          '.',
        ),
      ),
      h(
        'div',
        {
          style: {
            fontSize: 38,
            marginTop: 32,
            color: COLORS.body,
            lineHeight: 1.4,
            maxWidth: 900,
          },
        },
        dict.hero.tagline,
      ),
      h(
        'div',
        {
          style: {
            display: 'flex',
            marginTop: 'auto',
            paddingTop: 40,
            fontSize: 24,
            color: COLORS.dim,
          },
        },
        dict.skills.items.map((item) => item.name).join('  ·  '),
      ),
    ),
    { width: 1200, height: 630 },
  );

  const buffer = Buffer.from(await image.arrayBuffer());
  const out = join(ROOT, 'public', `og-${lang}.png`);
  await writeFile(out, buffer);
  console.log(`✓ public/og-${lang}.png (${(buffer.length / 1024).toFixed(1)} KB)`);
}

for (const lang of LOCALES) {
  await render(lang);
}
