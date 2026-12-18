import deep_package from '../assets/images/deep_package.webp?url'
import bright_package from '../assets/images/bright_package.webp?url'
import decaf_package from '../assets/images/decaf_package.webp?url'
import { getBrandShopLink } from './purchaseLinks.js'

// 아이콘(카테고리) 목록 — 이미지/이동경로/추적분류만 여기서 관리합니다.
// 설명 텍스트(description)는 src/i18n/*.js#icons 가 담당합니다.
// kind: 추적 분류 — 'best'(내부) / 'shop'(카카오 전환, 로케일별 랜딩) / 'instagram'(문의 전환)
const iconsSkeleton = [
  { id: 'icon-1', img: deep_package, to: '/products/deep', kind: 'best', key: 'best' },
  { id: 'icon-2', img: bright_package, kind: 'shop', key: 'kakaoGift' }, // to 는 로케일별 resolve
  { id: 'icon-3', img: decaf_package, to: 'https://www.instagram.com/newed_official/', kind: 'instagram', key: 'instagram' },
]

export function getIcons(dict) {
  return iconsSkeleton.map((i) => ({
    ...i,
    to: i.kind === 'shop' ? getBrandShopLink(dict.locale) : i.to,
    description: dict.icons[i.key],
  }))
}
