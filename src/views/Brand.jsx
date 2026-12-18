import { Fragment, useEffect } from 'react'
import '../css/brand.css'
import { trackContentView } from '../lib/analytics'
import BrandImg1 from '../assets/images/brandImg-1-656-480.png?url'
import BrandImg2 from '../assets/images/brandImg-2-615-200.png?url'
import BrandImg3 from '../assets/images/brandImg-3-615-200.png?url'

const sectionImages = [BrandImg2, BrandImg3]

// 브랜드 소개 페이지
export default function Brand({ dict }) {
  // 페이지 진입 = 콘텐츠조회 전환 (Meta ViewContent / Naver view_content)
  useEffect(() => {
    trackContentView('브랜드', 'page')
  }, [])

  const [first, ...rest] = dict.brand.sections

  return (
    <main className="brand">
      <h1 className="sr-only">{dict.brand.srH1}</h1>
      {/* 최상단 이미지: 좌우 여백 없이 꽉 참 */}
      <img className="brand-hero" src={BrandImg1} alt={dict.brand.heroAlt} />

      <section className="brand-section">
        <h2 className="brand-en">{first.headline}</h2>
        <h3 className="brand-ko">{first.caption}</h3>
        <p className="brand-desc">
          {first.desc.map((line, i) => (
            <span key={i}>
              {line}
              {i < first.desc.length - 1 && <br />}
            </span>
          ))}
        </p>
      </section>

      {rest.map((section, i) => (
        <Fragment key={section.headline}>
          {/* 이후 이미지: 좌우 여백 약간 */}
          <img
            className="brand-img"
            src={sectionImages[i]}
            alt={i === 0 ? dict.brand.img2Alt : dict.brand.img3Alt}
          />
          <section className="brand-section">
            <h2 className="brand-en">{section.headline}</h2>
            <h3 className="brand-ko">{section.caption}</h3>
            <p className="brand-desc">
              {section.desc.map((line, j) => (
                <span key={j}>
                  {line}
                  {j < section.desc.length - 1 && <br />}
                </span>
              ))}
            </p>
          </section>
        </Fragment>
      ))}
    </main>
  )
}
