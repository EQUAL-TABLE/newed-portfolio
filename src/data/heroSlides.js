import slideMain from '../assets/images/slideMain-kakao-615-615-0.png?url'
import slideImg1 from '../assets/images/deep-slide-615-615.png?url'
import slideImg2 from '../assets/images/bright-slide-615-615-1.png?url'
import slideImg3 from '../assets/images/bright-slide-615-615-2.png?url'
import slideImg4 from '../assets/images/decaf-slide-615-615.png?url'
import slideImg5 from '../assets/images/daily-slide-615-615.png?url'

// 히어로 캐러셀 슬라이드 — id 기준 이미지/이동경로만 여기서 관리합니다.
// 카피(headline/caption, 노출 순서)는 src/i18n/*.ts#hero.slides 가 담당합니다.
const heroSlideAssets = {
  'slide-5': { img: slideImg5, to: '/products/daily' },
  'slide-1': { img: slideMain, to: 'https://kko.to/Z9DxAN9Lik' },
  'slide-2': { img: slideImg1, to: '/products/deep' },
  'slide-3': { img: slideImg3, to: '/products/bright' },
  'slide-4': { img: slideImg4, to: '/products/decaf' },
}

export function getHeroSlides(dict) {
  return dict.hero.slides.map((s) => ({ ...s, ...heroSlideAssets[s.id] }))
}
