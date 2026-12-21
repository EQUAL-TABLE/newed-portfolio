import { useEffect } from 'react'
import '../css/return-policy.css'
import { trackContentView } from '../lib/analytics'

// 반품·환불 정책 페이지
export default function ReturnPolicy({ dict }) {
  // 페이지 진입 = 콘텐츠조회 전환 (Meta ViewContent / Naver view_content)
  useEffect(() => {
    trackContentView('반품·환불 정책', 'page')
  }, [])

  const { srH1, rules, issuePrefix, issueSuffix, channelNote, contactLine1, contactLine2, faqTitle, refundTitle } =
    dict.returnPolicy

  return (
    <main className="content return-policy">
      <h1 className="sr-only">{srH1}</h1>
      <h2 className="section-title">{refundTitle}</h2>

      <ul className="return-list">
        {rules.map((rule) => (
          <li key={rule}>{rule}</li>
        ))}
        <li>
          {issuePrefix}{' '}
          <a href={`mailto:${dict.contactEmail}`}>{dict.contactEmail}</a>
          {issueSuffix}
        </li>
      </ul>

      <p className="return-channel-note">{channelNote}</p>

      <div className="return-contact">
        <p>{contactLine1}</p>
        <p>{contactLine2}</p>
      </div>

      <h2 className="section-title">{faqTitle}</h2>

      <dl className="return-faq">
        {dict.faq.map(({ question, answer }) => (
          <div className="return-faq-item" key={question}>
            <dt>{question}</dt>
            <dd>{answer}</dd>
          </div>
        ))}
      </dl>
    </main>
  )
}
