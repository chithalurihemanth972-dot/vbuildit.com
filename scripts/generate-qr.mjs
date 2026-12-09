// Generates one QR code per website service page. Scanning a code opens a WhatsApp chat
// with VBuildIt, pre-filled with that page's message (src/data/service-whatsapp.json).
// Run after changing a message or the WhatsApp number:  npm run qr
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import QRCode from 'qrcode';

const root = new URL('../', import.meta.url);
const messages = JSON.parse(await readFile(new URL('src/data/service-whatsapp.json', root), 'utf8'));
const config = await readFile(new URL('src/config.ts', root), 'utf8');
const number = config.match(/whatsapp:\s*"(\d+)"/)?.[1];
if (!number) throw new Error('WhatsApp number not found in src/config.ts');

// each page's QR in its own colour, dark enough for any phone camera
const COLORS = {
  'wedding-websites': '#6b1426',
  'portfolio-websites': '#121816',
  'business-websites': '#4c1d95',
};

const outDir = new URL('public/qr/', root);
await mkdir(outDir, { recursive: true });

for (const [slug, message] of Object.entries(messages)) {
  const url = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
  // high error correction leaves room for the logo the page draws in the middle
  const options = { errorCorrectionLevel: 'H', margin: 2, color: { dark: COLORS[slug] ?? '#121816', light: '#ffffff' } };
  await writeFile(new URL(`${slug}.svg`, outDir), await QRCode.toString(url, { ...options, type: 'svg' }));
  await writeFile(new URL(`${slug}.png`, outDir), await QRCode.toBuffer(url, { ...options, width: 1024 }));
  console.log(`public/qr/${slug}.svg + .png  ->  ${url.slice(0, 60)}…`);
}
