// 로케일 → 도메인/경로 접두사 매핑의 단일 소스. BaseLayout.astro(런타임 메타/hreflang)와
// scripts/build-sitemaps.mjs(빌드 후 사이트맵 생성) 양쪽에서 공유합니다.
// ko 는 newed.kr, en/ja 는 newed.net 하위 /en, /ja 로 서빙 예정(M4 에서 실제 도메인 연결).
export const DOMAIN_BY_LOCALE = {
  ko: 'https://www.newed.kr',
  en: 'https://www.newed.net',
  ja: 'https://www.newed.net',
}

export const PREFIX_BY_LOCALE = { ko: '', en: '/en', ja: '/ja' }

export const LOCALES = ['ko', 'en', 'ja']

/** 로케일 공통 경로(예: /products/deep)를 해당 로케일의 정본 URL로 조립합니다.
 * prefix 가 있는 로케일(en/ja)의 홈('/')은 
 * prefix 자체가 이미 루트를 나타내므로 '/' 를 더 붙이지 않습니다 
 * 그렇지 않으면 "/en/" 처럼 실제로는 301 리다이렉트되는 URL이 만들어져
 * canonical·hreflang·sitemap에 트레일링 슬래시 없는 URL과 다른(리다이렉트되는) 주소가 실림. */
export function localeUrl(locale, localeRelativePath) {
  const prefix = PREFIX_BY_LOCALE[locale] ?? ''
  const path = prefix && localeRelativePath === '/' ? '' : localeRelativePath
  return `${DOMAIN_BY_LOCALE[locale]}${prefix}${path}`
}

/** 로케일 접두사가 포함된 실제 경로(예: /en/products/deep/)를 로케일 공통 경로로 정규화합니다.
 *  trailing slash 도 함께 제거합니다(사이트 전체가 trailing slash 없는 URL 을 쓰는 관례와 통일). */
export function toLocaleRelativePath(path) {
  const withoutLocale = path.replace(/^\/(en|ja)(?=\/|$)/, '') || '/'
  return withoutLocale.length > 1 ? withoutLocale.replace(/\/+$/, '') : withoutLocale
}

/** 내부 링크(예: /products/deep)에 현재 로케일 접두사를 붙입니다. 외부 URL에는 사용하지 않습니다. */
export function localizedPath(locale, path) {
  return `${PREFIX_BY_LOCALE[locale] ?? ''}${path}`
}
