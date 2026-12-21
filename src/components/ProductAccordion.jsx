import '../css/productAccordion.css'

// 상세 이미지 안에만 있던 텍스트(추출법/구성/식품표시사항)를 실제 텍스트로 노출하는 아코디언.
// <details>/<summary> 는 접혀 있어도 DOM 에 존재하는 콘텐츠라 검색엔진이 완전히 펼쳐진
// 콘텐츠와 동등하게 색인한다(화면에서만 숨기는 sr-only 와 달리, 사용자가 클릭하면 실제로 볼 수 있음).
export default function ProductAccordion({ dict, details }) {
  if (!details) return null

  const { extraction, compositionTitle, labelingTitle, labelFields, detailsToggle } = dict.productDetail
  const { varietyDesc, vividDesc, composition, labeling } = details
  const isMultiItem = labeling.items.length > 1

  return (
    <details className="pd-accordion">
      <summary className="pd-accordion-summary">{detailsToggle}</summary>

      <div className="pd-accordion-body">
        <section className="pd-accordion-section">
          <h3 className="pd-accordion-heading">{extraction.title}</h3>
          <p className="pd-accordion-lead">{extraction.lead}</p>
          <ul className="pd-accordion-points">
            <li>
              <strong>{extraction.calorieTitle}</strong>
              <span>{extraction.calorieDesc}</span>
            </li>
            <li>
              <strong>{extraction.varietyTitle}</strong>
              <span>{varietyDesc}</span>
            </li>
            <li>
              <strong>{extraction.vividTitle}</strong>
              <span>{vividDesc}</span>
            </li>
          </ul>
          <p className="pd-accordion-footnote">{extraction.footnote}</p>
        </section>

        <section className="pd-accordion-section">
          <h3 className="pd-accordion-heading">{compositionTitle}</h3>
          <dl className="pd-accordion-composition">
            {composition.map((c) => (
              <div key={c.name} className="pd-accordion-composition-item">
                <dt>{c.name}</dt>
                <dd>{c.desc}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="pd-accordion-section">
          <h3 className="pd-accordion-heading">{labelingTitle}</h3>

          {isMultiItem && (
            <div className="pd-accordion-table-wrap">
              <table className="pd-accordion-table">
                <thead>
                  <tr>
                    <th>{labelFields.productName}</th>
                    <th>{labelFields.netWeight}</th>
                    <th>{labelFields.ingredients}</th>
                    <th>{labelFields.reportNo}</th>
                  </tr>
                </thead>
                <tbody>
                  {labeling.items.map((item) => (
                    <tr key={item.name}>
                      <td>{item.name}</td>
                      <td>{item.netWeight}</td>
                      <td>{item.ingredients}</td>
                      <td>{item.reportNo}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <dl className="pd-accordion-labeling">
            {!isMultiItem && (
              <div>
                <dt>{labelFields.productName}</dt>
                <dd>{labeling.items[0].name}</dd>
              </div>
            )}
            <div>
              <dt>{labelFields.foodType}</dt>
              <dd>{labeling.foodType}</dd>
            </div>
            {!isMultiItem && (
              <div>
                <dt>{labelFields.ingredients}</dt>
                <dd>{labeling.items[0].ingredients}</dd>
              </div>
            )}
            {labeling.netWeight && (
              <div>
                <dt>{labelFields.netWeight}</dt>
                <dd>{labeling.netWeight}</dd>
              </div>
            )}
            <div>
              <dt>{labelFields.expiry}</dt>
              <dd>{labeling.expiry}</dd>
            </div>
            <div>
              <dt>{labelFields.packaging}</dt>
              <dd>{labeling.packaging}</dd>
            </div>
            <div>
              <dt>{labelFields.returnPlace}</dt>
              <dd>{labeling.returnPlace}</dd>
            </div>
            {labeling.reportNo && (
              <div>
                <dt>{labelFields.reportNo}</dt>
                <dd>{labeling.reportNo}</dd>
              </div>
            )}
            <div>
              <dt>{labelFields.manufacturer}</dt>
              <dd>{labeling.manufacturer}</dd>
            </div>
            <div>
              <dt>{labelFields.distributor}</dt>
              <dd>{labeling.distributor}</dd>
            </div>
            <div>
              <dt>{labelFields.cs}</dt>
              <dd>{labeling.cs}</dd>
            </div>
            <div>
              <dt>{labelFields.storage}</dt>
              <dd>{labeling.storage}</dd>
            </div>
          </dl>
        </section>
      </div>
    </details>
  )
}
