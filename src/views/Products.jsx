import '../css/home.css'
import ProductSection from '../components/ProductSection'
import IconList from '../components/IconList'

// 제품 목록 페이지 (/products). 홈과 동일한 제품 그리드를 재사용합니다.
export default function Products({ dict }) {
  return (
    <main className="content">
      <h1 className="sr-only">{dict.productsPage.h1}</h1>
      <p className="sr-only">{dict.productsPage.p}</p>
      <IconList dict={dict} />
      <ProductSection dict={dict} />
      <div className="products-blank" style={{ height: '6rem' }}></div>
    </main>
  )
}
