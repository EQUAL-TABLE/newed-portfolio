// 히어로 슬라이드 이미지 — 로케일별로 다른 이미지를 쓸 수 있도록 src/assets/images/{kr,en,ja}/
// 폴더에서 각각 import 합니다(폴더명 kr = ko 로케일). 지금은 세 폴더 전부 같은 이미지의 복사본이라
// 화면은 동일하게 보이지만, 나중에 로케일별 실제 크리에이티브가 나오면 해당 폴더의 파일만
// 교체하면 됩니다(이 파일의 import 경로/코드는 그대로 둬도 됨).
import slideMainKo from '../assets/images/kr/slideMain-kakao-615-615-0.png?url'
import slideMainEn from '../assets/images/en/slideMain-kakao-615-615-0.png?url'
import slideMainJa from '../assets/images/ja/slideMain-kakao-615-615-0.png?url'

import slideImg1Ko from '../assets/images/kr/deep-slide-615-615.png?url'
import slideImg1En from '../assets/images/en/deep-slide-615-615.png?url'
import slideImg1Ja from '../assets/images/ja/deep-slide-615-615.png?url'

import slideImg3Ko from '../assets/images/kr/bright-slide-615-615-2.png?url'
import slideImg3En from '../assets/images/en/bright-slide-615-615-2.png?url'
import slideImg3Ja from '../assets/images/ja/bright-slide-615-615-2.png?url'

import slideImg4Ko from '../assets/images/kr/decaf-slide-615-615.png?url'
import slideImg4En from '../assets/images/en/decaf-slide-615-615.png?url'
import slideImg4Ja from '../assets/images/ja/decaf-slide-615-615.png?url'

import slideImg5Ko from '../assets/images/kr/daily-slide-615-615.png?url'
import slideImg5En from '../assets/images/en/daily-slide-615-615.png?url'
import slideImg5Ja from '../assets/images/ja/daily-slide-615-615.png?url'

import { getBrandShopLink } from './purchaseLinks.js'

const slideMain = { ko: slideMainKo, en: slideMainEn, ja: slideMainJa }
const slideImg1 = { ko: slideImg1Ko, en: slideImg1En, ja: slideImg1Ja }
const slideImg3 = { ko: slideImg3Ko, en: slideImg3En, ja: slideImg3Ja }
const slideImg4 = { ko: slideImg4Ko, en: slideImg4En, ja: slideImg4Ja }
const slideImg5 = { ko: slideImg5Ko, en: slideImg5En, ja: slideImg5Ja }

// 히어로 캐러셀 슬라이드 — id 기준 이미지(로케일별 맵)/이동경로만 여기서 관리합니다(slide-1 의
// to 는 브랜드 공통 구매 랜딩이라 로케일별 resolve). 카피(headline/caption, 노출 순서)는
// src/i18n/*.js#hero.slides 가 담당합니다.
const heroSlideAssets = {
  'slide-5': { img: slideImg5, to: '/products/daily' },
  'slide-1': { img: slideMain }, // to 는 로케일별 resolve
  'slide-2': { img: slideImg1, to: '/products/deep' },
  'slide-3': { img: slideImg3, to: '/products/bright' },
  'slide-4': { img: slideImg4, to: '/products/decaf' },
}

export function getHeroSlides(dict) {
  return dict.hero.slides.map((s) => {
    const asset = heroSlideAssets[s.id]
    const to = s.id === 'slide-1' ? getBrandShopLink(dict.locale) : asset.to
    const img = asset.img[dict.locale] ?? asset.img.ko
    return { ...s, img, to }
  })
}
