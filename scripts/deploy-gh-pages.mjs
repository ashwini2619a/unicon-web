import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

const cwd = process.cwd()
const remoteUrl = execFileSync('git', ['remote', 'get-url', 'origin'], { cwd, encoding: 'utf8' }).trim()

if (!remoteUrl) {
  console.error('No git remote named origin found.')
  process.exit(1)
}

const siteUrl = (process.env.SITE_URL || 'https://ashwini2619a.github.io/unicon-web').trim().replace(/\/+$/, '')
const parsed = new URL(siteUrl)
const basePath = parsed.pathname.replace(/\/+$/, '') || '/'

console.log(`Building unicon for ${siteUrl} (base: ${basePath})...`)
execFileSync(process.platform === 'win32' ? 'npm.cmd' : 'npm', ['run', 'build'], {
  cwd,
  stdio: 'inherit',
  shell: process.platform === 'win32',
  env: {
    ...process.env,
    VITE_BASE_PATH: basePath,
    SITE_URL: siteUrl,
  },
})

const distDir = path.join(cwd, 'dist')
fs.writeFileSync(path.join(distDir, '.nojekyll'), '', 'utf8')

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'unicon-gh-pages-'))
try {
  fs.cpSync(distDir, tmpDir, { recursive: true })
  execFileSync('git', ['init', '-b', 'gh-pages'], { cwd: tmpDir, stdio: 'inherit' })
  execFileSync('git', ['add', '-A'], { cwd: tmpDir, stdio: 'inherit' })
  execFileSync('git', ['commit', '-m', 'Deploy unicon to GitHub Pages'], {
    cwd: tmpDir,
    stdio: 'inherit',
  })
  execFileSync('git', ['push', '--force', remoteUrl, 'HEAD:refs/heads/gh-pages'], {
    cwd: tmpDir,
    stdio: 'inherit',
  })
  console.log(`Published dist/ to gh-pages branch on ${remoteUrl}`)
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true })
}
