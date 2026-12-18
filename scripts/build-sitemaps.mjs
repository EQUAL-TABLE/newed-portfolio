// 빌드 후 실행(postbuild): 도메인별로 분리된 사이트맵 2개를 생성합니다.
//   dist/sitemap-ko.xml    — newed.kr 에 서빙할 ko 전용 사이트맵
//   dist/sitemap-en-ja.xml — newed.net 에 서빙할 en/ja 사이트맵(hreflang alternate 포함)
//
// 라우팅에 실제 쓰이는 것과 동일한 소스(staticRoutes.js + productsCore.js)를 사이트맵 생성의
// 유일한 소스로 사용합니다 — 수동으로 중복 유지되는 경로 목록이 실제 라우트와 어긋나는 걸 방지.
//
// 도메인별 서빙은 Amplify rewrite(M4)에서 처리합니다. 지금은 두 파일을 dist/ 에 만들어두기만 합니다.

import { writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { staticPaths } from '../src/data/staticRoutes.js'
import { getProductsCore } from '../src/data/productsCore.js'
import { ko } from '../src/i18n/ko.js'
import { LOCALES, localeUrl } from '../src/lib/seoUrls.js'

const __dirname = dirname(fileURLToPath(import.meta.url))
const DIST = join(__dirname, '..', 'dist')

// 상품 id 는 로케일과 무관(스켈레톤 기준)하므로 ko dict 로 한 번만 구합니다.
const productPaths = getProductsCore(ko).map((p) => p.innerTo)
const allPaths = [...staticPaths, ...productPaths]

const esc = (s) => String(s).replace(/&/g, '&amp;')
const lastmod = new Date().toISOString().slice(0, 10)

function urlEntry(loc, alternates) {
  const altLinks = alternates
    .map(({ hreflang, href }) => `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${esc(href)}" />`)
    .join('\n')
  return `  <url>\n    <loc>${esc(loc)}</loc>\n    <lastmod>${lastmod}</lastmod>\n${altLinks}\n  </url>`
}

function buildSitemap(urlEntries) {
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urlEntries.join('\n')}\n</urlset>\n`
}

// ko 전용 사이트맵 — 단일 로케일만 서빙되는 도메인이라 hreflang alternate 불필요.
const koEntries = allPaths.map((path) => {
  const loc = localeUrl('ko', path)
  return `  <url>\n    <loc>${esc(loc)}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`
})
await writeFile(join(DIST, 'sitemap-ko.xml'), buildSitemap(koEntries), 'utf8')

// en/ja 사이트맵 — 서로를 참조하는 hreflang alternate(ko 포함, x-default 는 ko) 를 넣습니다.
const enJaEntries = []
for (const locale of ['en', 'ja']) {
  for (const path of allPaths) {
    const alternates = [
      ...LOCALES.map((l) => ({ hreflang: l, href: localeUrl(l, path) })),
      { hreflang: 'x-default', href: localeUrl('ko', path) },
    ]
    enJaEntries.push(urlEntry(localeUrl(locale, path), alternates))
  }
}
await writeFile(join(DIST, 'sitemap-en-ja.xml'), buildSitemap(enJaEntries), 'utf8')

console.log(`sitemap-ko.xml: ${koEntries.length} urls`)
console.log(`sitemap-en-ja.xml: ${enJaEntries.length} urls`)
