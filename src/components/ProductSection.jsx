import { getProducts } from '../data/products'
import ProductCard from './ProductCard'
import { trackShopClick } from '../lib/analytics'
import orangeArrow from '../assets/images/orange-arrow.png?url'

// 제품 그리드 마지막 칸 CTA → 카카오 선물하기 브랜드 페이지
const KAKAO_BRAND_URL = 'https://kko.to/Z9DxAN9Lik'

export default function ProductSection({ dict }) {
  const products = getProducts(dict)
  return (
    <section id="products">
      <h2 className="section-title">{dict.productsPage.sectionTitle}</h2>
      <div className="products">
        {products.map((product, index) => (
          <ProductCard key={product.id} product={product} index={index} locale={dict.locale} />
        ))}

        {/* 마지막 칸: 카카오 브랜드 페이지로 이동(구매의도 전환) */}
        {/* <a
          className="product-more"
          href={KAKAO_BRAND_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackShopClick('product_more', KAKAO_BRAND_URL)}
        >
          <img className="product-more-img" src={orangeArrow} alt="상품 더보기" />
          <span className="product-more-text">제품 더 알아보기</span>
        </a> */}
      </div>
      
      <p className="purchase-notice">{dict.productsPage.purchaseNotice}</p>
    </section>
  )
}
