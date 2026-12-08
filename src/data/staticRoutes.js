// 상품 상세(/products/:id)를 제외한 정적 페이지 경로 목록 — 새 페이지를 추가하면 이 배열과
// src/pages/*.astro(+ en/ja 하위) 양쪽에 반영합니다. scripts/build-sitemaps.mjs 가 이 목록을
// 사이트맵 생성의 단일 소스로 사용합니다(수동 중복 배열로 인한 드리프트 방지).
export const staticPaths = ['/', '/brand', '/products', '/events', '/return-policy']
