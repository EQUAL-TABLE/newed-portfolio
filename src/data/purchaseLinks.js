// 언어별 구매 랜딩 URL의 단일 소스. "바로 구매"/"카카오선물하기"/히어로 slide-1 이 전부 여기를 참조합니다.
//
// 지금은 ko/en/ja 전부 동일한 카카오톡 선물하기 링크를 씁니다. 실제 로케일별 판매채널이
// 정해지면(en→Amazon, ja→Qoo10 Japan 등) 이 파일의 en/ja 값만 바꾸면 됩니다 — 컴포넌트/데이터
// 구조는 그대로 두고 URL만 교체하면 되도록 미리 분리해둔 것입니다.

// 브랜드 공통 구매 랜딩(아이콘 "카카오선물하기", 히어로 slide-1 이 참조).
export const BRAND_SHOP_LINK = {
  ko: 'https://kko.to/Z9DxAN9Lik',
  en: 'https://kko.to/Z9DxAN9Lik', // TODO: Amazon 랜딩으로 교체 예정
  ja: 'https://www.qoo10.jp/shop/NEWED', // TODO: Qoo10 Japan 랜딩으로 교체 예정
}

// 제품별 구매 랜딩("바로 구매" 버튼). id 는 productsCore.js 의 id 와 매칭됩니다.
export const PRODUCT_SHOP_LINKS = {
  deep: {
    ko: 'https://www.qoo10.jp/shop/NEWED',
    en: 'https://www.qoo10.jp/shop/NEWED', // TODO: Amazon 랜딩으로 교체 예정
    ja: 'https://www.qoo10.jp/shop/NEWED', // TODO: Qoo10 Japan 랜딩으로 교체 예정
  },
  bright: {
    ko: 'https://www.qoo10.jp/shop/NEWED',
    en: 'https://www.qoo10.jp/shop/NEWED', // TODO: Amazon 랜딩으로 교체 예정
    ja: 'https://www.qoo10.jp/shop/NEWED', // TODO: Qoo10 Japan 랜딩으로 교체 예정
  },
  decaf: {
    ko: 'https://www.qoo10.jp/shop/NEWED',
    en: 'https://www.qoo10.jp/shop/NEWED', // TODO: Amazon 랜딩으로 교체 예정
    ja: 'https://www.qoo10.jp/shop/NEWED', // TODO: Qoo10 Japan 랜딩으로 교체 예정
  },
  daily: {
    ko: 'https://www.qoo10.jp/shop/NEWED',
    en: 'https://www.qoo10.jp/shop/NEWED', // TODO: Amazon 랜딩으로 교체 예정
    ja: 'https://www.qoo10.jp/shop/NEWED', // TODO: Qoo10 Japan 랜딩으로 교체 예정
  },
}

/** 특정 상품의 로케일별 구매 랜딩 URL. 로케일 값이 없으면 ko 로 안전하게 폴백합니다. */
export function getProductShopLink(id, locale) {
  const links = PRODUCT_SHOP_LINKS[id]
  return links?.[locale] ?? links?.ko
}

/** 브랜드 공통 구매 랜딩 URL(아이콘/히어로 slide-1 용). */
export function getBrandShopLink(locale) {
  return BRAND_SHOP_LINK[locale] ?? BRAND_SHOP_LINK.ko
}
