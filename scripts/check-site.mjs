import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'

const root = new URL('..', import.meta.url).pathname
const dist = join(root, 'dist')
const failures = []

function fail(message) {
  failures.push(message)
}

function read(path) {
  return readFileSync(path, 'utf8')
}

function walk(dir, files = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry)
    if (statSync(full).isDirectory()) walk(full, files)
    else files.push(full)
  }
  return files
}

if (!existsSync(dist)) {
  console.error('Rode npm run build antes de npm test.')
  process.exit(1)
}

const publicFiles = walk(dist).filter((file) => /\.(html|js|css|xml|txt|json)$/.test(file))
for (const file of publicFiles) {
  const text = read(file)
  if (text.includes('localhost')) {
    fail(`localhost encontrado em ${file.replace(root, '')}`)
  }
}

const requiredSources = [
  ['src/pages/Termos.jsx', '1. O que é o MelhoraAi'],
  ['src/pages/Termos.jsx', '8. Lei aplicável'],
  ['src/pages/Privacidade.jsx', '1. Papéis no tratamento'],
  ['src/pages/Privacidade.jsx', '9. Alterações desta Política'],
  ['src/sections/Hero.jsx', '100% gratuito para prefeituras'],
  ['src/sections/Hero.jsx', 'Sem custo de licença do software'],
  ['src/sections/Hero.jsx', 'Quero na minha cidade'],
  ['src/components/VideoPlayer.jsx', 'Assistir o vídeo'],
  ['src/mockups/DashboardMockup.jsx', 'não são resultados de um município'],
  ['src/sections/Funding.jsx', 'Como funciona o financiamento'],
  ['src/sections/Sponsor.jsx', 'Seja patrocinador ou apoiador'],
  ['src/components/SponsorForm.jsx', 'Quero apoiar o projeto'],
  ['src/sections/Faq.jsx', 'Não há dispensa automática de formalidades'],
  ['src/mockups/DashboardMockup.jsx', 'Dados ilustrativos da interface'],
  ['src/config.js', "razaoSocial: '[PREENCHER]'"],
  ['src/contexts/DemoAccessContext.jsx', 'Solicitar acesso à demonstração'],
  ['public/robots.txt', 'Sitemap: https://www.melhoraai.com.br/sitemap.xml'],
  ['public/sitemap.xml', 'https://www.melhoraai.com.br/termos'],
  ['public/sitemap.xml', 'https://www.melhoraai.com.br/privacidade'],
  ['vercel.json', '"destination": "/index.html"'],
]

for (const [file, snippet] of requiredSources) {
  const full = join(root, file)
  if (!existsSync(full) || !read(full).includes(snippet)) {
    fail(`Trecho obrigatório ausente em ${file}: ${snippet}`)
  }
}

const config = read(join(root, 'src/config.js'))
if (config.includes('/admin/login')) {
  fail('config.js não deve inventar o caminho /admin/login')
}
if (!config.includes('publicHttpsUrl')) {
  fail('config.js precisa filtrar URLs públicas')
}

const video = join(root, 'public/videos/comercial-prefeitos.mp4')
if (!existsSync(video)) fail('Vídeo do hero ausente')
else if (statSync(video).size > 12 * 1024 * 1024) {
  fail('Vídeo do hero continua grande demais para o celular')
}

const og = join(root, 'public/og-melhoraai.png')
if (!existsSync(og)) fail('Imagem Open Graph ausente')

if (failures.length) {
  console.error(failures.map((item) => `- ${item}`).join('\n'))
  process.exit(1)
}

console.log(`check-site ok (${publicFiles.length} arquivos públicos verificados)`)
