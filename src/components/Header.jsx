import { useEffect, useRef, useState } from 'react'
import txtLogoColor from '../assets/images/txtLogo_color.png?url'
import { trackMenuClick, trackShopClick, trackInstagramClick } from '../lib/analytics'
import { localeUrl, localizedPath, toLocaleRelativePath, LOCALES } from '../lib/seoUrls'

const LANG_LABEL = { ko: '한국어', en: 'ENGLISH', ja: '日本語' }

// 외부 메뉴 클릭 추적: shop → 구매의도 전환 / instagram → 문의 전환
function trackExternalMenu(item) {
  if (item.kind === 'shop') trackShopClick('menu', item.href)
  else if (item.kind === 'instagram') trackInstagramClick('header', item.href)
}

// 언어 선택 드롭다운 — 지구본 아이콘 클릭으로 열고 닫음, 바깥 클릭 시 자동으로 닫힘.
// 자동 리다이렉트 없이 수동 선택만 제공(크롤러/사용자 혼선 방지). 지금 보고 있는 페이지와
// 동일한 경로를 유지한 채 언어만 전환합니다.
function LangSwitcher({ pathname, dict }) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const onClickOutside = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [open])

  const relativePath = toLocaleRelativePath(pathname)

  return (
    <div className="lang-switcher" ref={rootRef}>
      <button
        type="button"
        className="lang-toggle"
        aria-haspopup="true"
        aria-expanded={open}
        aria-label={dict.nav.langSwitcherLabel}
        onClick={() => setOpen((v) => !v)}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="bi bi-globe" viewBox="0 0 16 16">
          <path d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8m7.5-6.923c-.67.204-1.335.82-1.887 1.855A8 8 0 0 0 5.145 4H7.5zM4.09 4a9.3 9.3 0 0 1 .64-1.539 7 7 0 0 1 .597-.933A7.03 7.03 0 0 0 2.255 4zm-.582 3.5c.03-.877.138-1.718.312-2.5H1.674a7 7 0 0 0-.656 2.5zM4.847 5a12.5 12.5 0 0 0-.338 2.5H7.5V5zM8.5 5v2.5h2.99a12.5 12.5 0 0 0-.337-2.5zM4.51 8.5a12.5 12.5 0 0 0 .337 2.5H7.5V8.5zm3.99 0V11h2.653c.187-.765.306-1.608.338-2.5zM5.145 12q.208.58.468 1.068c.552 1.035 1.218 1.65 1.887 1.855V12zm.182 2.472a7 7 0 0 1-.597-.933A9.3 9.3 0 0 1 4.09 12H2.255a7 7 0 0 0 3.072 2.472M3.82 11a13.7 13.7 0 0 1-.312-2.5h-2.49c.062.89.291 1.733.656 2.5zm6.853 3.472A7 7 0 0 0 13.745 12H11.91a9.3 9.3 0 0 1-.64 1.539 7 7 0 0 1-.597.933M8.5 12v2.923c.67-.204 1.335-.82 1.887-1.855q.26-.487.468-1.068zm3.68-1h2.146c.365-.767.594-1.61.656-2.5h-2.49a13.7 13.7 0 0 1-.312 2.5m2.802-3.5a7 7 0 0 0-.656-2.5H12.18c.174.782.282 1.623.312 2.5zM11.27 2.461c.247.464.462.98.64 1.539h1.835a7 7 0 0 0-3.072-2.472c.218.284.418.598.597.933M10.855 4a8 8 0 0 0-.468-1.068C9.835 1.897 9.17 1.282 8.5 1.077V4z" />
        </svg>
      </button>

      {open && (
        <div className="lang-dropdown" role="menu">
          {LOCALES.map((l) => (
            <a
              key={l}
              role="menuitem"
              className={l === dict.locale ? 'active' : ''}
              href={localeUrl(l, relativePath)}
              aria-current={l === dict.locale ? 'true' : undefined}
              onClick={() => {
                trackMenuClick(`lang_${l}`, 'header')
                setOpen(false)
              }}
            >
              {LANG_LABEL[l]}
            </a>
          ))}
        </div>
      )}
    </div>
  )
}

// Astro MPA에는 클라이언트 라우터가 없으므로, 현재 경로는 SSR 시점에 서버에서 넘겨받은
// pathname 하나로 판단합니다(react-router의 NavLink가 하던 .active 클래스 부여를 대체).
export default function Header({ pathname = '/', dict }) {
  const home = localizedPath(dict.locale, '/')
  // 네비게이션 메뉴 정의 — label 은 dict.nav 에서, 구조(경로/추적분류)는 여기서 관리.
  const menu = [
    { label: dict.nav.brand, to: localizedPath(dict.locale, '/brand'), menuName: 'brand' },
    { label: dict.nav.product, to: localizedPath(dict.locale, '/products'), menuName: 'product' }, // 제품 목록 페이지(내부)
    { label: dict.nav.event, href: 'https://www.instagram.com/newed_official/', external: true, kind: 'instagram' }, // 인스타그램
  ]

  return (
    <header>
      <div className="topbar">
        <LangSwitcher pathname={pathname} dict={dict} />

        {/* 로고 클릭 시 홈으로 이동 */}
        <a href={home} onClick={() => trackMenuClick('logo', 'header')}>
          <img className="topbar-logo" src={txtLogoColor} alt={dict.brandNameShort} />
        </a>
      </div>
      <nav className="nav">
        <a
          className={pathname === home ? 'active' : ''}
          href={home}
          onClick={() => trackMenuClick('home', 'header')}
        >
          {dict.nav.home}
        </a>
        {menu.map((item) =>
          item.external ? (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackExternalMenu(item)}
            >
              {item.label}
            </a>
          ) : (
            <a
              key={item.label}
              className={pathname.startsWith(item.to) ? 'active' : ''}
              href={item.to}
              onClick={() => trackMenuClick(item.menuName, 'header')}
            >
              {item.label}
            </a>
          )
        )}
      </nav>
    </header>
  )
}
