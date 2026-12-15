import { copyFileSync, readdirSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { defineConfig, normalizePath, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages serves this site from a sub-path like https://<user>.github.io/<repo>/.
// The deploy workflow sets BASE_PATH automatically (e.g. "/portfolio/", or "/" for a
// <user>.github.io repo or a custom domain), so you never have to edit this by hand.
// Locally it falls back to "/" so `npm run dev` just works.
const base = process.env.BASE_PATH || '/'

// GitHub Pages doesn't know about client-side routes like /projects/longhorn-baja-racing,
// so a refresh on those URLs would 404. Copying index.html to 404.html makes GitHub
// serve the app for any unknown path, and React Router takes it from there.
function spaFallback(): Plugin {
  let outDir = 'dist'
  return {
    name: 'spa-404-fallback',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      copyFileSync(resolve(outDir, 'index.html'), resolve(outDir, '404.html'))
    },
  }
}

// Vite only live-updates code and styles. Files in public/ (your images, resume,
// etc.) are served as-is, so replacing one used to need a manual browser refresh.
// This reloads the page automatically whenever a file in public/ is added,
// replaced, or deleted while `npm run dev` is running.
function reloadOnPublicChange(): Plugin {
  return {
    name: 'reload-on-public-change',
    apply: 'serve',
    configureServer(server) {
      const publicDir = normalizePath(server.config.publicDir)
      const reload = (file: string) => {
        if (normalizePath(file).startsWith(`${publicDir}/`)) {
          server.ws.send({ type: 'full-reload' })
        }
      }
      server.watcher.on('add', reload)
      server.watcher.on('change', reload)
      server.watcher.on('unlink', reload)
    },
  }
}

// Photos that must never appear on the site. The build stops with an error if
// any of them is added to public/ or mentioned in src/ (any file extension).
const OMITTED_PHOTOS = [
  'DSC05583', 'DSC05586', 'DSC05587', 'DSC05589', 'DSC05596', 'DSC05597', 'DSC05599', 'DSC05602', 'DSC05604',
  'DSC05608', 'DSC05619', 'DSC05635', 'DSC05648', 'DSC05650', 'DSC05665', 'DSC05687', 'DSC05704', 'DSC05706',
  'DSC05707', 'DSC05713', 'DSC05719', 'DSC05729', 'DSC05732', 'DSC05867', 'DSC05873', 'DSC05874', 'DSC05878',
  'DSC05879', 'DSC05881', 'DSC05886', 'DSC05891', 'DSC05893', 'DSC05895', 'DSC05897', 'DSC05899', 'DSC05904',
  'DSC05907', 'DSC05909', 'DSC05917', 'DSC05920', 'DSC05925', 'DSC05930', 'DSC05932', 'DSC05935', 'DSC05941',
  'DSC05943', 'DSC05945', 'DSC05948', 'DSC05958', 'DSC05961', 'DSC05962', 'DSC05985', 'DSC05991', 'DSC05994',
  'DSC06006', 'DSC06009', 'DSC06014', 'DSC06015', 'DSC06020', 'DSC06051', 'DSC06058', 'DSC06061', 'DSC06100',
  'DSC06104', 'DSC06133', 'DSC06136', 'DSC06137', 'DSC06141', 'DSC06146', 'DSC06153', 'DSC06161',
]

function blockOmittedPhotos(): Plugin {
  const pattern = new RegExp(`\\b(${OMITTED_PHOTOS.join('|')})\\b`, 'i')
  const walk = (dir: string): string[] =>
    readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
      const full = join(dir, entry.name)
      return entry.isDirectory() ? walk(full) : [full]
    })
  return {
    name: 'block-omitted-photos',
    buildStart() {
      const root = process.cwd()
      const problems = [
        ...walk(join(root, 'public')).filter((file) => pattern.test(file)),
        ...walk(join(root, 'src')).filter((file) => pattern.test(readFileSync(file, 'utf8'))),
      ]
      if (problems.length > 0) {
        this.error(`These files contain or reference photos on the do-not-use list:\n${problems.join('\n')}`)
      }
    },
  }
}

export default defineConfig({
  base,
  plugins: [react(), spaFallback(), reloadOnPublicChange(), blockOmittedPhotos()],
  server: {
    // This project lives in OneDrive, which can hide file saves from the normal
    // file watcher. Polling checks for changes every 300 ms so Ctrl+S always
    // updates the browser.
    watch: { usePolling: true, interval: 300 },
  },
})
