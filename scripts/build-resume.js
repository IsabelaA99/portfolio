// Gera public/curriculo.pdf a partir de resume/curriculo.html usando o Chrome headless.
// Caminho do Chrome: variável CHROME_PATH ou o padrão do macOS.
import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const candidates = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  `${process.env.HOME}/Desktop/Google Chrome.app/Contents/MacOS/Google Chrome`,
  '/usr/bin/google-chrome',
].filter(Boolean)
const chrome = candidates.find((p) => existsSync(p))
if (!chrome) {
  console.error('Chrome não encontrado. Defina CHROME_PATH.')
  process.exit(1)
}

const input = pathToFileURL(resolve('resume/curriculo.html')).href
const output = resolve('public/curriculo.pdf')
execFileSync(chrome, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', `--print-to-pdf=${output}`, input], { stdio: 'ignore' })
console.log(`PDF gerado em ${output}`)
