// 상품의 비(非)텍스트 데이터(id/가격/링크)만 모은 스켈레톤 — 번역 가능한 텍스트(name/description/badge 등)는
// src/i18n/*.js#products 에 있습니다. 이미지 파일을 import 하지 않으므로 products.js(React, 이미지 포함)와
// scripts/build-sitemaps.mjs(Node) 양쪽에서 공통으로 안전하게 import 할 수 있습니다.
const productsSkeleton = [
  { id: 'deep', accent: 'var(--orange)', price: '14,000원', to: 'https://kko.to/CC1C1xYfhF', innerTo: '/products/deep' },
  { id: 'bright', accent: 'var(--blue)', price: '14,000원', to: 'https://kko.to/CC1C1xYfhF', innerTo: '/products/bright' },
  { id: 'decaf', accent: 'var(--purple)', price: '14,000원', to: 'https://kko.to/CC1C1xYfhF', innerTo: '/products/decaf' },
  { id: 'daily', accent: 'var(--daily)', price: '36,000원', to: 'https://kko.to/aS8-0ouLNY', innerTo: '/products/daily' },
]

// dict.products[id] 의 번역 텍스트(badge/name/detailName/description/srOnlyDesc)를 합쳐 반환합니다.
export function getProductsCore(dict) {
  return productsSkeleton.map((p) => ({ ...p, ...dict.products[p.id] }))
}
