// JSON-LD(구조화 데이터) 객체 생성 — BaseLayout.astro 가 각 페이지 프런트매터에서 호출합니다.
// 순수 데이터 변환 함수만 두고 React/Astro 전용 코드는 넣지 않습니다.

import { getProductsCore } from './productsCore.js'
import { getProductShopLink, BRAND_SHOP_LINK } from './purchaseLinks.js'
import { localeUrl, DOMAIN_BY_LOCALE } from '../lib/seoUrls.js'

// 로케일별 결제 통화 — 
// ko/en 은 아직 KRW 표기(dict.products 참고), 
// ja 는 Qoo10 Japan 판매채널이 확정되어 JPY 로 전환됨
const PRICE_CURRENCY_BY_LOCALE = { ko: 'KRW', en: 'KRW', ja: 'JPY' }

// 홈/브랜드: 회사(Organization) — Footer.jsx 의 사업자정보와 동일한 값을 사용합니다.
// 대표자명(문준석)은 의도적으로 제외 — 개인정보라 구조화 데이터에는 넣지 않습니다.
export function organizationJsonLd(dict) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: dict.jsonld.orgName,
    alternateName: dict.jsonld.alternateName,
    legalName: dict.jsonld.legalName,
    url: localeUrl(dict.locale, '/'),
    logo: `${DOMAIN_BY_LOCALE[dict.locale]}/OGimage.png`,
    contactPoint: {
      '@type': 'ContactPoint',
      email: dict.contactEmail,
      contactType: 'customer service',
    },

    // 카카오/Qoo10 은 판매 채널이지 조직의 "동일 개체" 프로필은 아니지만, 
    // 공식 구매처로서 브랜드 식별에 도움이 되므로 포함 
    // — 로케일과 무관하게 항상 같은 값을 노출합니다.
    // (sameAs 는 "이 조직"을 가리켜야 하므로 로케일별로 달라지면 안 됨)
    sameAs: [
      'https://www.instagram.com/newed_official/',
      BRAND_SHOP_LINK.ko,
      BRAND_SHOP_LINK.ja,
    ],
  }
}

// 브랜드 소개 페이지: AboutPage. dict.seo.brand(title/description)와 경로를 받아 조립합니다.
export function aboutPageJsonLd({ path, title, description }, dict) {
  return {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    url: localeUrl(dict.locale, path),
    name: title,
    description,
  }
}

// 상품 목록 페이지: ItemList. dict.products 순서 그대로 위치(position)를 매깁니다.
export function itemListJsonLd(dict) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: getProductsCore(dict).map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: localeUrl(dict.locale, p.innerTo),
      name: p.name,
    })),
  }
}

// FAQ 페이지: FAQPage. faqs 는 { question, answer } 배열(dict.faq) — 화면에 동일하게
// 노출되는 질문/답변만 넣어야 합니다(미노출 콘텐츠를 FAQ 구조화 데이터로만 넣는 것은 스팸 정책 위반).
export function faqPageJsonLd(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  }
}

// 홈: 사이트(WebSite)
export function websiteJsonLd(dict) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: dict.jsonld.orgName,
    url: localeUrl(dict.locale, '/'),
  }
}

// 상품 상세: Product. seoImage 는 dict.seo.products[id].image(상대경로, 선택).
// 재고: 수량 관리를 하지 않으므로 항상 InStock 고정. 리뷰/평점 필드는 newed.kr 자체 수집 데이터가
// 없어 넣지 않음(근거 없는 aggregateRating은 검색엔진 스팸 정책 위험).
// 실제 판매는 자사몰이 아니라 카카오톡 선물하기/Qoo10 Japan 단일 채널(purchaseLinks.js)이므로
// offers.url 은 그 구매 링크를 그대로 쓰고, 자사 배송/반품 정책(shippingDetails,
// hasMerchantReturnPolicy)은 넣지 않습니다 — 넣으면 자사가 직접 배송/반품을 처리하는 것처럼
// 보여 실제 판매 방식과 어긋납니다.
export function productJsonLd(product, seoImage, dict) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description.replace(/<\/?br\s*\/?>/gi, ' ').trim(),
    image: seoImage ? `${DOMAIN_BY_LOCALE[dict.locale]}${seoImage}` : undefined,
    brand: { '@type': 'Brand', name: dict.jsonld.orgName },
    offers: {
      '@type': 'Offer',
      url: getProductShopLink(product.id, dict.locale),
      priceCurrency: PRICE_CURRENCY_BY_LOCALE[dict.locale] ?? 'KRW',
      price: String(product.price).replace(/[^\d]/g, ''),
      availability: 'https://schema.org/InStock',
    },
  }
}
