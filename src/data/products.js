// deep 이미지 =================
import deepThumbImg from '../assets/images/deep-thumbImg-300-300.png?url';
import deepProductImg from '../assets/images/deep-productImg-656-656.png?url';
import deepDescripImg1 from '../assets/images/deep-productDetail-1.webp?url';
import deepDescripImg2 from '../assets/images/deep-productDetail-2.webp?url';
import deepDescripImg3 from '../assets/images/deep-productDetail-3.webp?url';
import deepPackage from '../assets/images/deep_package.webp?url';

// bright 이미지 =================
import brightThumbImg from '../assets/images/bright-thumbImg-300-300.png?url';
import brightProductImg from '../assets/images/bright-productImg-656-656.png?url';
import brightDescripImg1 from '../assets/images/bright-productDetail-1.webp?url';
import brightDescripImg2 from '../assets/images/bright-productDetail-2.webp?url';
import brightDescripImg3 from '../assets/images/bright-productDetail-3.webp?url';
import brightPackage from '../assets/images/bright_package.webp?url';

// decaf 이미지 =================
import decafThumbImg from '../assets/images/decaf-thumbImg-300-300.png?url';
import decafProductImg from '../assets/images/decaf-productImg-656-656.png?url';
import decafDescripImg1 from '../assets/images/decaf-productDetail-1.webp?url';
import decafDescripImg2 from '../assets/images/decaf-productDetail-2.webp?url';
import decafDescripImg3 from '../assets/images/decaf-productDetail-3.webp?url';
import decafPackage from '../assets/images/decaf_package.webp?url';

// daily 이미지 =================
import dailyThumbImg from '../assets/images/daily-thumbImg-300-300.png?url';
import dailyProductImg from '../assets/images/daily-productImg-656-656.png?url';
import dailyDescripImg1 from '../assets/images/daily-productDetail-1.webp?url';
import dailyDescripImg2 from '../assets/images/daily-productDetail-2.webp?url';
import dailyDescripImg3 from '../assets/images/daily-productDetail-3.webp?url';
import dailyPackage from '../assets/images/daily_package.webp?url';

import { getProductsCore } from './productsCore';

const images = {
  deep: {
    thumbImg: deepThumbImg,
    productImg: deepProductImg,
    descripImg1: deepDescripImg1,
    descripImg2: deepDescripImg2,
    descripImg3: deepDescripImg3,
    package: deepPackage,
  },
  bright: {
    thumbImg: brightThumbImg,
    productImg: brightProductImg,
    descripImg1: brightDescripImg1,
    descripImg2: brightDescripImg2,
    descripImg3: brightDescripImg3,
    package: brightPackage,
  },
  decaf: {
    thumbImg: decafThumbImg,
    productImg: decafProductImg,
    descripImg1: decafDescripImg1,
    descripImg2: decafDescripImg2,
    descripImg3: decafDescripImg3,
    package: decafPackage,
  },
  daily: {
    thumbImg: dailyThumbImg,
    productImg: dailyProductImg,
    descripImg1: dailyDescripImg1,
    descripImg2: dailyDescripImg2,
    descripImg3: dailyDescripImg3,
    package: dailyPackage,
  },
};

// 상품 목록 — 텍스트는 dict.products(src/i18n), 이미지는 여기서 합쳐 최종 배열을 만듭니다.
// 상품이 늘어나면 productsCore.js 의 스켈레톤과 dict.products 에 항목을 추가하고 여기 images 에
// 이미지 세트만 더하면 됩니다.
export function getProducts(dict) {
  return getProductsCore(dict).map((p) => ({ ...p, ...images[p.id] }));
}
