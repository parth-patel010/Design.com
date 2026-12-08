import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const root = process.cwd()

/** Raster images the site actually displays, sized for their layout (about 2x). */
const jobs = [
  { input: 'public/logo.png', maxWidth: 400, maxHeight: 120 },
  { input: 'public/logo-dark-mode.png', maxWidth: 560, maxHeight: 168 },
  { input: 'public/brands/swastika.png', maxWidth: 280, maxHeight: 280 },
  { input: 'public/brands/netsec.png', maxWidth: 520, maxHeight: 220 },
  { input: 'public/brands/brand-1.png', maxWidth: 256, maxHeight: 256 },
  { input: 'public/brands/brand-2.png', maxWidth: 480, maxHeight: 280 },
  { input: 'public/brands/brand-3.png', maxWidth: 240, maxHeight: 280 },
  { input: 'public/brands/brand-4.png', maxWidth: 760, maxHeight: 200 },
  { input: 'public/brands/brand-5.png', maxWidth: 640, maxHeight: 160 },
  { input: 'public/brands/brand-6.png', maxWidth: 480, maxHeight: 200 },
  { input: 'public/brands/brand-7.png', maxWidth: 560, maxHeight: 180 },
  { input: 'public/brands/brand-8.png', maxWidth: 240, maxHeight: 180 },
  { input: 'public/brands/brand-9.png', maxWidth: 760, maxHeight: 160 },
  { input: 'public/brands/brand-10.png', maxWidth: 720, maxHeight: 240 },
  { input: 'public/services/ocean-wallpaper.jpg', maxWidth: 540, maxHeight: 960 },
  { input: 'public/services/parth.png', maxWidth: 96, maxHeight: 96 },
  { input: 'public/reviews/rev-aditya.png', maxWidth: 96, maxHeight: 96 },
  { input: 'public/reviews/rev-suraj.png', maxWidth: 96, maxHeight: 96 },
  { input: 'public/reviews/rev-nitish.png', maxWidth: 96, maxHeight: 96 },
  { input: 'public/reviews/rev-sachin.png', maxWidth: 96, maxHeight: 96 },
  { input: 'public/reviews/rev-samarth.png', maxWidth: 96, maxHeight: 96 },
  { input: 'public/creatives/poster-app.jpg', maxWidth: 480, maxHeight: 854 },
  { input: 'public/creatives/poster-startup.jpg', maxWidth: 480, maxHeight: 854 },
  { input: 'public/creatives/poster-software.jpg', maxWidth: 480, maxHeight: 854 },
  { input: 'public/process-hero-poster.jpg', maxWidth: 1280, maxHeight: 720 },
  { input: '/tmp/media/hero-frame.png', outBase: 'public/hero-poster', maxWidth: 960, maxHeight: 540 },
]

const unused = [
  'public/crop-c1.png',
  'public/crop-c3.png',
  'public/crop-c4.png',
  'public/phone-ad-asset.png',
  'public/phone-preview.png',
  'public/phone-crop-inspect.png',
  'public/phone-highres.png',
  'public/ad-creative.png',
  'public/app-ui-preview.jpg',
  'public/process-hero-bg.jpg',
  'public/process-hero-original.jpg',
  'public/brands/brand-1-isolated.png',
  'public/brands/brand-2-crisp.png',
  'public/brands/brand-6-transparent.png',
  'public/creatives/creative-1.png',
  'public/creatives/creative-2.png',
  'public/creatives/creative-3.png',
  'public/creatives/creative-studio-logo.png',
  'public/creatives/spectrum-icon-extracted.png',
  'public/services/app-candidate-1.png',
  'public/services/app-candidate-2.png',
  'public/services/app-candidate-3.png',
  'public/services/app-ui-raw.png',
  'public/services/app-screen.png',
  'public/services/ai-ui-raw.png',
  'public/services/startup-ui-raw.png',
  'public/services/startup-dashboard.png',
  'public/services/software-ui-raw.png',
  'public/services/software-code.png',
  'public/services/ai-dashboard.png',
  'public/services/ai-home.png',
  'public/services/manu.webp',
  'public/services/sw-preview-thumb.png',
  'public/services/st-preview-thumb.png',
  'public/services/ai-preview-thumb.png',
  'public/services/ai-home-thumb.png',
  'public/services/ai-dashboard-thumb.png',
  'public/services/app-cand-1-thumb.png',
  'public/services/app-cand-2-thumb.png',
  'public/services/app-cand-3-thumb.png',
  'public/services/app-preview-thumb.png',
  'public/services/app-screen-thumb.png',
]

function publicKey(outBase) {
  const rel = outBase.replace(/^public/, '').replace(/\\/g, '/')
  return rel.startsWith('/') ? rel : `/${rel}`
}

async function writeOgImage() {
  const logo = await sharp(path.join(root, 'public/logo.png'))
    .resize({ height: 86, withoutEnlargement: true })
    .png()
    .toBuffer()
  const logoMeta = await sharp(logo).metadata()
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="58%" stop-color="#f3f8ff"/>
      <stop offset="100%" stop-color="#e6f0ff"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect x="0" y="0" width="16" height="630" fill="#0070F3"/>
  <circle cx="1060" cy="110" r="190" fill="#0070F3" fill-opacity="0.08"/>
  <circle cx="990" cy="540" r="150" fill="#10b981" fill-opacity="0.10"/>
  <text x="88" y="390" font-family="Arial, Helvetica, sans-serif" font-size="54" font-weight="700" fill="#0f172a">Web &amp; App Development</text>
  <text x="88" y="456" font-family="Arial, Helvetica, sans-serif" font-size="32" fill="#0070F3">Vadodara · Websites, apps, and custom software</text>
</svg>`
  const out = path.join(root, 'public/og-image.jpg')
  await sharp(Buffer.from(svg))
    .composite([{ input: logo, left: 88, top: 168 }])
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(out)
  const stat = fs.statSync(out)
  console.log(
    `og-image.jpg ${stat.size} bytes, logo ${logoMeta.width}x${logoMeta.height}`,
  )
}

async function convertOne(job) {
  const inputPath = path.isAbsolute(job.input) ? job.input : path.join(root, job.input)
  const outBase = job.outBase
    ? path.join(root, job.outBase)
    : inputPath.replace(/\.(png|jpe?g|webp)$/i, '')
  const pipeline = sharp(inputPath).rotate().resize({
    width: job.maxWidth,
    height: job.maxHeight,
    fit: 'inside',
    withoutEnlargement: true,
  })
  const resized = pipeline.clone()
  const webpPath = `${outBase}.webp`
  const avifPath = `${outBase}.avif`
  await pipeline.webp({ quality: 78, alphaQuality: 90, effort: 4 }).toFile(webpPath)
  await resized.avif({ quality: 50, effort: 4 }).toFile(avifPath)
  const meta = await sharp(webpPath).metadata()
  const key = publicKey(path.relative(root, outBase))
  const before = fs.existsSync(inputPath) ? fs.statSync(inputPath).size : 0
  const webpSize = fs.statSync(webpPath).size
  const avifSize = fs.statSync(avifPath).size
  console.log(
    `${key} ${meta.width}x${meta.height}  ${Math.round(before / 1024)}KB -> webp ${Math.round(webpSize / 1024)}KB / avif ${Math.round(avifSize / 1024)}KB`,
  )
  if (!job.input.startsWith('/tmp') && inputPath !== webpPath && fs.existsSync(inputPath)) {
    fs.rmSync(inputPath)
  }
  return [key, { width: meta.width, height: meta.height }]
}

const meta = {}
await writeOgImage()
for (const job of jobs) {
  const [key, size] = await convertOne(job)
  meta[key] = size
}

fs.mkdirSync(path.join(root, 'src/generated'), { recursive: true })
fs.writeFileSync(
  path.join(root, 'src/generated/image-meta.json'),
  `${JSON.stringify(meta, null, 2)}\n`,
)

for (const file of unused) {
  const target = path.join(root, file)
  if (fs.existsSync(target)) {
    fs.rmSync(target)
    console.log('removed unused', file)
  }
}
