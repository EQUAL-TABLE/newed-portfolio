import { useState } from 'react'
import PrivacyPolicy from './PrivacyPolicy'
import {
  trackMenuClick,
  trackAccordionToggle,
  trackInstagramClick,
  trackModalOpen,
} from '../lib/analytics'
import { localizedPath } from '../lib/seoUrls'

export default function Footer({ dict }) {
  const [bizOpen, setBizOpen] = useState(false)      // 사업자정보 아코디언
  const [privacyOpen, setPrivacyOpen] = useState(false) // 개인정보처리방침 모달
  const [bizLine1, bizLine2, bizLine3] = dict.footer.bizInfoLines

  return (
    <footer className="footer" id="footer">
      <p className="footer-copy">{dict.footer.copyright}</p>

      <nav className="footer-menu">
        {/* 브랜드소개 → 브랜드 페이지 이동 */}
        <a href={localizedPath(dict.locale, '/brand')} onClick={() => trackMenuClick('brand', 'footer')}>{dict.footer.brandLink}</a>
        <span className="footer-divider">｜</span>
        {/* 사업자정보 → 아코디언 토글 */}
        <button
          type="button"
          className="footer-link"
          onClick={() => {
            const next = !bizOpen
            trackAccordionToggle('business_info', next)
            setBizOpen(next)
          }}
          aria-expanded={bizOpen}
        >
          {dict.footer.bizInfoToggle}
        </button>
        <span className="footer-divider">｜</span>
        {/* 인스타그램 → 외부 링크(새 탭) = 문의 전환 */}
        <a
          href="https://www.instagram.com/newed_official/"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackInstagramClick('footer', 'https://www.instagram.com/newed_official/')
          }
        >
          {dict.footer.instagramLink}
        </a>
        <span className="footer-divider">｜</span>
        {/* 개인정보처리방침 → 모달 */}
        <button
          type="button"
          className="footer-link"
          onClick={() => {
            trackModalOpen('privacy')
            setPrivacyOpen(true)
          }}
        >
          {dict.footer.privacyLink}
        </button>
      </nav>

      {/* 사업자정보 아코디언 영역 */}
      <div className={`footer-biz ${bizOpen ? 'open' : ''}`}>
        <div className="footer-biz-inner">
          <p>{bizLine1}</p>
          <p>{bizLine2}</p>
          <p>{bizLine3}</p>
        </div>
      </div>

      <p className="footer-contact">
        {dict.footer.contactPrefix}{' '}
        <a href={`mailto:${dict.contactEmail}`}>{dict.contactEmail}</a>{' '}
        {dict.footer.contactSuffix}
      </p>

      <PrivacyPolicy isOpen={privacyOpen} onClose={() => setPrivacyOpen(false)} dict={dict} />
    </footer>
  )
}
