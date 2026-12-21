import { useEffect, useRef, useState } from 'react'
import { getProducts } from '../data/products'
import { trackShopClick, trackContentView, trackProductClick } from '../lib/analytics'
import { localizedPath } from '../lib/seoUrls'
import ProductAccordion from '../components/ProductAccordion'
import '../css/productDetail.css'

// 제품 상세 페이지. id 로 상품을 특정합니다(Astro getStaticPaths 가 유효한 id만 생성).
// 구성: 메인이미지 → 제품명 → 설명 → 가격 → 상세이미지
export default function ProductDetail({ id, dict }) {
  const products = getProducts(dict)
  const product = products.find((p) => p.id === id)
  const buybarRef = useRef(null)
  const detailRef = useRef(null)
  const [showTop, setShowTop] = useState(false)   // 맨 위로 버튼 노출 여부

  // 다른 제품으로 전환되면(id 변경) 스크롤을 최상단으로 되돌린다.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  // 상품 상세 도달 = 콘텐츠조회(ViewContent) 1회. 진입 경로(카드/히어로/관련링크/직접 URL) 무관.
  useEffect(() => {
    if (product) trackContentView(product.name, 'detail', product.id)
  }, [product])

  // 상세 이미지가 화면에 들어오기 시작하면 '맨 위로' 버튼을 노출한다.
  // (스크롤 최상단에서는 숨김 → 상세 이미지 top 이 뷰포트 안에 들어온 순간부터 표시)
  useEffect(() => {
    const el = detailRef.current
    if (!el) return
    let raf = 0
    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        setShowTop(el.getBoundingClientRect().top < window.innerHeight)
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [product])

  // 고정 구매 버튼바의 실제 높이만큼 푸터 하단에 여백을 확보한다.
  // (버튼 글자가 px 고정이라 화면 폭에 따라 rem 여백과 비율이 어긋나므로,
  //  고정값 대신 실제 높이를 측정해 CSS 변수 --pd-buybar-h 로 전달)
  useEffect(() => {
    const el = buybarRef.current
    if (!el) return
    const root = document.documentElement
    const update = () => root.style.setProperty('--pd-buybar-h', `${el.offsetHeight}px`)
    update()
    const ro = new ResizeObserver(update)   // 폰트 로드·리사이즈로 높이가 바뀌어도 추종
    ro.observe(el)
    return () => {
      ro.disconnect()
      root.style.removeProperty('--pd-buybar-h')   // 다른 페이지에 잔여값 남지 않도록 정리
    }
  }, [product])

  // description 안의 <br> / </br> 를 실제 줄바꿈으로 렌더링
  const lines = product.description.split(/<\/?br\s*\/?>/i)

  // '제품 더 알아보기' — 현재 제품을 제외한 나머지 제품
  const others = products.filter((p) => p.id !== product.id)

  return (
    <main className="pd">
      {/* 메인 이미지 */}
      <img className="pd-main" src={product.productImg} alt={product.name} />

      <div className="pd-info">
        <p className="sr-only">{product.srOnlyDesc}</p>

        {/* 제품명 — nameHead(기본색) + nameAccent(제품별 강조색) + nameTail(기본색).
            로케일별 띄어쓰기/어순이 달라 i18n 데이터에서 직접 세 조각을 받습니다. */}
        <h1 className="pd-name">
          {product.nameHead}
          {product.nameAccent && (
            <>
              {' '}
              <span style={{ color: product.accent }}>{product.nameAccent}</span>
            </>
          )}
          {product.nameTail}
        </h1>

        {/* 설명 */}
        <p className="pd-desc">
          {lines.map((line, i) => (
            <span key={i}>
              {line}
              {i < lines.length - 1 && <br />}
            </span>
          ))}
        </p>

        {/* 가격 */}
        <p className="pd-price">{product.price}</p>
      </div>

      {/* 제품 상세 이미지 */}
      <img
        ref={detailRef}
        className="pd-detail"
        src={product.descripImg1}
        alt={`${product.name} ${dict.productDetail.detailImageAltSuffix}`}
      />
      <img
        className="pd-detail"
        src={product.descripImg2}
        alt={`${product.name} ${dict.productDetail.detailImageAltSuffix}`}
      />
      <img
        className="pd-detail"
        src={product.descripImg3}
        alt={`${product.name} ${dict.productDetail.detailImageAltSuffix}`}
      />

      {/* 제품 상세 정보 — 상세 이미지 안에만 있던 추출법/구성/식품표시사항을 텍스트로도 제공(SEO/접근성).
          <details>/<summary> 는 접혀 있어도 DOM 에 실제로 존재하는 콘텐츠라 검색엔진이 동등하게 색인합니다. */}
      <ProductAccordion dict={dict} details={product.details} />

      {/* 제품 더 알아보기 — 현재 제품 외 나머지 제품(패키지 이미지 + 제품명) */}
      <section className="pd-more">
        <h2 className="pd-more-title">{dict.productDetail.moreTitle}</h2>
        <div className="pd-more-list">
          {others.map((p, i) => (
            <a
              key={p.id}
              className="pd-more-item"
              href={localizedPath(dict.locale, p.innerTo)}
              onClick={() => trackProductClick(p.name, p.id, i)}
            >
              <img className="pd-more-img" src={p.package} alt={p.name} />
              <span className="pd-more-name">{p.name}</span>
            </a>
          ))}
        </div>
      </section>

      {/* 맨 위로 버튼 — 상세 이미지가 보이기 시작하면 노출, 구매 버튼바 위에 위치 */}
      <button
        type="button"
        className={`pd-top ${showTop ? 'is-visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label={dict.productDetail.backToTopLabel}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 19V5M12 5l-6 6M12 5l6 6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {/* 하단 고정 구매 버튼 — product.to 로 새 탭 이동 */}
      <div className="pd-buybar" ref={buybarRef}>
        {/* 버튼 위에 떠 있는 말풍선 — "오직 카카오" + 카카오선물 아이콘(ko 전용) + "선물하기에서만".
            아이콘은 카카오톡 선물하기 로고라 ko(카카오 채널)에서만 보여주고, en/ja(Qoo10 등 다른 구매
            채널)에서는 숨깁니다. ja는 말풍선 자체를 숨깁니다. */}
        {dict.locale !== 'ja' && (
          <span className="pd-buy-bubble" aria-hidden="true">
            {dict.productDetail.buyBubblePrefix} <b className="pd-buy-bubble-hl">{dict.productDetail.buyBubbleHighlight}</b>
            {dict.locale === 'ko' && (
              <svg className="pd-buy-bubble-icon" viewBox="0 0 500 500" role="img" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M328.02,143.23c17.16-23.98,10.55-51.99-10.95-68.39-19.68-15.01-48.55-13.64-67.56,7.44-17.05-18.79-42.11-22.39-62.31-11.32-19.44,10.65-30.57,35.5-22.33,58.01,6.26,17.09,18.94,27,33.54,40.74l-72.39,38.58c-6.62,3.53-11.46,11.31-11.4,19.41l1.06,138.2,118.92,65.58c8.45,4.66,18.89,6.16,29.4.39l120.16-65.95.3-150.28-82.4-45.38,25.96-27.03ZM196.36,135.14c-11.3-11.3-14.78-30.95-2.45-40.36,26.59-20.31,40.79,13.1,54.72,14.99,12.15,1.65,24.17-30.9,51.93-17.86,9.83,4.62,20.8,22.6,9.18,34.57l-60.11,61.92-53.26-53.26ZM237,404.58l-99.38-52.06.05-110.64,100.57,51.34-1.25,111.36ZM362.79,352l-100.75,53.97.58-113.67,98.04-50.74,2.14,110.43ZM347.74,221.18l-98.45,52.13-96.95-51.45,61.33-31.96c18.93,6.6,30.4,37.78,45.71,22.36l23.74-23.92,64.62,32.83Z"
                />
                <path
                  fill="currentColor"
                  d="M309.73,126.47c11.62-11.97.65-29.95-9.18-34.57-27.75-13.04-39.78,19.51-51.93,17.86-13.93-1.89-28.13-35.3-54.72-14.99-12.33,9.41-8.85,29.06,2.45,40.36l53.26,53.26,60.11-61.92Z"
                />
              </svg>
            )}
            {dict.productDetail.buyBubbleSuffix}
          </span>
        )}
        <a
          className="pd-buy"
          href={product.to}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackShopClick(`buybutton_${product.id}`, product.to, product.id)}
        >
          {dict.productDetail.buyButton}
        </a>
      </div>
    </main>
  )
}
