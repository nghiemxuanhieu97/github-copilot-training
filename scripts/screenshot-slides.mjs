import { chromium } from 'playwright'
import { spawn } from 'child_process'
import { mkdir } from 'fs/promises'
import { existsSync } from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const OUT_DIR = path.join(ROOT, 'screenshots')
const TOTAL_SLIDES = 9
const PORT = 5173

async function waitForServer(url, timeout = 30_000) {
  const start = Date.now()
  while (Date.now() - start < timeout) {
    try {
      const res = await fetch(url)
      if (res.ok) return
    } catch {}
    await new Promise(r => setTimeout(r, 500))
  }
  throw new Error(`Server at ${url} did not start in time`)
}

async function main() {
  if (!existsSync(OUT_DIR)) await mkdir(OUT_DIR, { recursive: true })

  console.log('Starting dev server...')
  const server = spawn('npm', ['run', 'dev', '--', '--port', String(PORT)], {
    cwd: ROOT,
    shell: true,
    stdio: 'pipe',
  })

  server.stderr.on('data', d => process.stdout.write(d))

  const BASE_URL = `http://localhost:${PORT}`
  await waitForServer(BASE_URL)
  console.log('Dev server ready.')

  const browser = await chromium.launch()
  const page = await browser.newPage()
  await page.setViewportSize({ width: 1920, height: 1080 })

  for (let i = 1; i <= TOTAL_SLIDES; i++) {
    const url = `${BASE_URL}/#slide-${i}`
    console.log(`Capturing slide ${i}...`)
    await page.goto(url, { waitUntil: 'networkidle' })
    // Wait for GSAP animations to fully complete
    await page.waitForTimeout(5000)
    const outPath = path.join(OUT_DIR, `slide-${String(i).padStart(2, '0')}.png`)
    await page.screenshot({ path: outPath, fullPage: false })
    console.log(`  Saved: ${outPath}`)
  }

  await browser.close()
  server.kill()
  console.log(`\nDone! Screenshots saved to: ${OUT_DIR}`)
}

main().catch(err => {
  console.error(err)
  process.exit(1)
})
