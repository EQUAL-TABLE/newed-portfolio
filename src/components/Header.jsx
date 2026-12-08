import txtLogoColor from '../assets/images/txtLogo_color.png?url'
import { trackMenuClick, trackShopClick, trackInstagramClick } from '../lib/analytics'
import { localizedPath } from '../lib/seoUrls'

// 외부 메뉴 클릭 추적: shop → 구매의도 전환 / instagram → 문의 전환
function trackExternalMenu(item) {
  if (item.kind === 'shop') trackShopClick('menu', item.href)
  else if (item.kind === 'instagram') trackInstagramClick('header', item.href)
}

// Astro MPA에는 클라이언트 라우터가 없으므로, 현재 경로는 SSR 시점에 서버에서 넘겨받은
// pathname 하나로 판단합니다(react-router의 NavLink가 하던 .active 클래스 부여를 대체).
export default function Header({ pathname = '/', dict }) {
  const home = localizedPath(dict.locale, '/')
  // 네비게이션 메뉴 정의 — label 은 dict.nav 에서, 구조(경로/추적분류)는 여기서 관리.
  const menu = [
    { label: dict.nav.brand, to: localizedPath(dict.locale, '/brand'), menuName: 'brand' },
    { label: dict.nav.product, to: localizedPath(dict.locale, '/products'), menuName: 'product' }, // 제품 목록 페이지(내부)
    { label: dict.nav.event, href: 'https://www.instagram.com/p/DgbZ8tAplrJ/', external: true, kind: 'instagram' }, // 인스타그램
  ]

  return (
    <header>
      <div className="topbar">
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
