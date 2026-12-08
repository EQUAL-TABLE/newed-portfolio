// JSON-LD(구조화 데이터) 객체 생성 — BaseLayout.astro 가 각 페이지 프런트매터에서 호출합니다.
// 순수 데이터 변환 함수만 두고 React/Astro 전용 코드는 넣지 않습니다.

import { getProductsCore } from './productsCore.js'
import { localeUrl } from '../lib/seoUrls.js'

// 홈/브랜드: 회사(Organization) — Footer.jsx 의 사업자정보와 동일한 값을 사용합니다.
// 대표자명(문준석)은 의도적으로 제외 — 개인정보라 구조화 데이터에는 넣지 않습니다.
export function organizationJsonLd(dict) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: dict.jsonld.orgName,
    legalName: dict.jsonld.legalName,
    url: localeUrl(dict.locale, '/'),
    logo: localeUrl(dict.locale, '/OGimage.png'),
    sameAs: ['https://www.instagram.com/newed_official/'],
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
export function productJsonLd(product, seoImage, dict) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description.replace(/<\/?br\s*\/?>/gi, ' ').trim(),
    image: seoImage ? localeUrl(dict.locale, seoImage) : undefined,
    brand: { '@type': 'Brand', name: dict.jsonld.orgName },
    offers: {
      '@type': 'Offer',
      url: localeUrl(dict.locale, `/products/${product.id}`),
      // TODO: en/ja 가 실제 로케일 통화(USD/JPY)로 바뀌면 product.price 포맷에 맞춰
      // priceCurrency 도 로케일별로 분기해야 함(지금은 en/ja 도 KRW 동일 표기 — dict.products 참고)
      priceCurrency: 'KRW',
      price: String(product.price).replace(/[^\d]/g, ''),
      availability: 'https://schema.org/InStock',
      // 전국 무료배송(제주·도서산간 배송 불가), 출고 1~2일+배송 1~2일 — 실제 운영 기준(사용자 확인, 2026-10-12)
      shippingDetails: {
        '@type': 'OfferShippingDetails',
        shippingRate: { '@type': 'MonetaryAmount', value: '0', currency: 'KRW' },
        shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'KR' },
        deliveryTime: {
          '@type': 'ShippingDeliveryTime',
          handlingTime: { '@type': 'QuantitativeValue', minValue: 1, maxValue: 2, unitCode: 'DAY' },
          transitTime: { '@type': 'QuantitativeValue', minValue: 1, maxValue: 2, unitCode: 'DAY' },
        },
      },
      // 반품: ReturnPolicy.jsx 정책(단순변심 불가, 하자 상품만 7일 이내)을 구조화 데이터로 반영
      hasMerchantReturnPolicy: {
        '@type': 'MerchantReturnPolicy',
        url: localeUrl(dict.locale, '/return-policy'),
        applicableCountry: 'KR',
        returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
        merchantReturnDays: 7,
        returnMethod: 'https://schema.org/ReturnByMail',
      },
    },
  }
}
