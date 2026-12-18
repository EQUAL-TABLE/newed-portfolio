// deep 이미지 =================
import deepThumbImg from '../assets/images/deep-thumbImg-300-300.png?url';
import deepProductImg from '../assets/images/deep-productImg-656-656.png?url';
import deepPackage from '../assets/images/deep_package.webp?url';
// 상세 이미지(descripImg1~3)는 로케일별로 다른 이미지를 쓸 수 있도록 src/assets/images/{kr,en,ja}/
// 폴더에서 각각 import 합니다(폴더명 kr = ko 로케일). 지금은 세 폴더 전부 같은 이미지의 복사본이며,
// 나중에 로케일별 실제 상세 이미지가 나오면 해당 폴더의 파일만 교체하면 됩니다.
import deepDescripImg1Ko from '../assets/images/kr/deep-productDetail-1.webp?url';
import deepDescripImg1En from '../assets/images/en/deep-productDetail-1.webp?url';
import deepDescripImg1Ja from '../assets/images/ja/deep-productDetail-1.webp?url';
import deepDescripImg2Ko from '../assets/images/kr/deep-productDetail-2.webp?url';
import deepDescripImg2En from '../assets/images/en/deep-productDetail-2.webp?url';
import deepDescripImg2Ja from '../assets/images/ja/deep-productDetail-2.webp?url';
import deepDescripImg3Ko from '../assets/images/kr/deep-productDetail-3.webp?url';
import deepDescripImg3En from '../assets/images/en/deep-productDetail-3.webp?url';
import deepDescripImg3Ja from '../assets/images/ja/deep-productDetail-3.webp?url';

// bright 이미지 =================
import brightThumbImg from '../assets/images/bright-thumbImg-300-300.png?url';
import brightProductImg from '../assets/images/bright-productImg-656-656.png?url';
import brightPackage from '../assets/images/bright_package.webp?url';
import brightDescripImg1Ko from '../assets/images/kr/bright-productDetail-1.webp?url';
import brightDescripImg1En from '../assets/images/en/bright-productDetail-1.webp?url';
import brightDescripImg1Ja from '../assets/images/ja/bright-productDetail-1.webp?url';
import brightDescripImg2Ko from '../assets/images/kr/bright-productDetail-2.webp?url';
import brightDescripImg2En from '../assets/images/en/bright-productDetail-2.webp?url';
import brightDescripImg2Ja from '../assets/images/ja/bright-productDetail-2.webp?url';
import brightDescripImg3Ko from '../assets/images/kr/bright-productDetail-3.webp?url';
import brightDescripImg3En from '../assets/images/en/bright-productDetail-3.webp?url';
import brightDescripImg3Ja from '../assets/images/ja/bright-productDetail-3.webp?url';

// decaf 이미지 =================
import decafThumbImg from '../assets/images/decaf-thumbImg-300-300.png?url';
import decafProductImg from '../assets/images/decaf-productImg-656-656.png?url';
import decafPackage from '../assets/images/decaf_package.webp?url';
import decafDescripImg1Ko from '../assets/images/kr/decaf-productDetail-1.webp?url';
import decafDescripImg1En from '../assets/images/en/decaf-productDetail-1.webp?url';
import decafDescripImg1Ja from '../assets/images/ja/decaf-productDetail-1.webp?url';
import decafDescripImg2Ko from '../assets/images/kr/decaf-productDetail-2.webp?url';
import decafDescripImg2En from '../assets/images/en/decaf-productDetail-2.webp?url';
import decafDescripImg2Ja from '../assets/images/ja/decaf-productDetail-2.webp?url';
import decafDescripImg3Ko from '../assets/images/kr/decaf-productDetail-3.webp?url';
import decafDescripImg3En from '../assets/images/en/decaf-productDetail-3.webp?url';
import decafDescripImg3Ja from '../assets/images/ja/decaf-productDetail-3.webp?url';

// daily 이미지 =================
import dailyThumbImg from '../assets/images/daily-thumbImg-300-300.png?url';
import dailyProductImg from '../assets/images/daily-productImg-656-656.png?url';
import dailyPackage from '../assets/images/daily_package.webp?url';
import dailyDescripImg1Ko from '../assets/images/kr/daily-productDetail-1.webp?url';
import dailyDescripImg1En from '../assets/images/en/daily-productDetail-1.webp?url';
import dailyDescripImg1Ja from '../assets/images/ja/daily-productDetail-1.webp?url';
import dailyDescripImg2Ko from '../assets/images/kr/daily-productDetail-2.webp?url';
import dailyDescripImg2En from '../assets/images/en/daily-productDetail-2.webp?url';
import dailyDescripImg2Ja from '../assets/images/ja/daily-productDetail-2.webp?url';
import dailyDescripImg3Ko from '../assets/images/kr/daily-productDetail-3.webp?url';
import dailyDescripImg3En from '../assets/images/en/daily-productDetail-3.webp?url';
import dailyDescripImg3Ja from '../assets/images/ja/daily-productDetail-3.webp?url';

import { getProductsCore } from './productsCore';

const images = {
  deep: {
    thumbImg: deepThumbImg,
    productImg: deepProductImg,
    descripImg1: { ko: deepDescripImg1Ko, en: deepDescripImg1En, ja: deepDescripImg1Ja },
    descripImg2: { ko: deepDescripImg2Ko, en: deepDescripImg2En, ja: deepDescripImg2Ja },
    descripImg3: { ko: deepDescripImg3Ko, en: deepDescripImg3En, ja: deepDescripImg3Ja },
    package: deepPackage,
  },
  bright: {
    thumbImg: brightThumbImg,
    productImg: brightProductImg,
    descripImg1: { ko: brightDescripImg1Ko, en: brightDescripImg1En, ja: brightDescripImg1Ja },
    descripImg2: { ko: brightDescripImg2Ko, en: brightDescripImg2En, ja: brightDescripImg2Ja },
    descripImg3: { ko: brightDescripImg3Ko, en: brightDescripImg3En, ja: brightDescripImg3Ja },
    package: brightPackage,
  },
  decaf: {
    thumbImg: decafThumbImg,
    productImg: decafProductImg,
    descripImg1: { ko: decafDescripImg1Ko, en: decafDescripImg1En, ja: decafDescripImg1Ja },
    descripImg2: { ko: decafDescripImg2Ko, en: decafDescripImg2En, ja: decafDescripImg2Ja },
    descripImg3: { ko: decafDescripImg3Ko, en: decafDescripImg3En, ja: decafDescripImg3Ja },
    package: decafPackage,
  },
  daily: {
    thumbImg: dailyThumbImg,
    productImg: dailyProductImg,
    descripImg1: { ko: dailyDescripImg1Ko, en: dailyDescripImg1En, ja: dailyDescripImg1Ja },
    descripImg2: { ko: dailyDescripImg2Ko, en: dailyDescripImg2En, ja: dailyDescripImg2Ja },
    descripImg3: { ko: dailyDescripImg3Ko, en: dailyDescripImg3En, ja: dailyDescripImg3Ja },
    package: dailyPackage,
  },
};

// 상품 목록 — 텍스트는 dict.products(src/i18n), 이미지는 여기서 합쳐 최종 배열을 만듭니다.
// 상품이 늘어나면 productsCore.js 의 스켈레톤과 dict.products 에 항목을 추가하고 여기 images 에
// 이미지 세트만 더하면 됩니다. descripImg1~3 은 로케일별 맵이라 dict.locale 기준으로 resolve 합니다.
export function getProducts(dict) {
  return getProductsCore(dict).map((p) => {
    const img = images[p.id];
    const locale = dict.locale;
    return {
      ...p,
      ...img,
      descripImg1: img.descripImg1[locale] ?? img.descripImg1.ko,
      descripImg2: img.descripImg2[locale] ?? img.descripImg2.ko,
      descripImg3: img.descripImg3[locale] ?? img.descripImg3.ko,
    };
  });
}
