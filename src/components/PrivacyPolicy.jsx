import { useEffect } from 'react'

/**
 * PrivacyPolicy 모달
 *
 * 본 사이트는 로그인·회원가입·결제 기능이 없는 포트폴리오/소개 사이트로,
 * 개인을 직접 식별하는 정보는 별도 입력받지 않으며, GA4·Meta 픽셀의 쿠키 기반 가명·익명
 * 정보만 통계 분석과 광고 성과 측정 목적으로 수집합니다.
 * 라우터가 아닌 모달(오버레이) 형태로 열고 닫도록 설계했습니다.
 *
 * 기능: 배경 흐림(blur) / 오버레이 클릭·ESC 로 닫기 / 열려 있는 동안 배경 스크롤 잠금.
 */

// 방침 시행일 (사이트 운영/배포 시점에 맞춰 수정)
const EFFECTIVE_DATE = '2026년 12월 18일'
const EFFECTIVE_DATE_EN = 'December 18, 2026'
const EFFECTIVE_DATE_JA = '2026年12月18日'

// 본문(법률 조항)은 ko/en/ja 로 번역되어 있습니다. title/closeLabel 등 UI 문구는 dict 를 사용합니다.
export default function PrivacyPolicy({ isOpen, onClose, dict }) {
  // 모달이 열려 있는 동안 배경 스크롤을 잠그고, ESC 키로 닫을 수 있게 처리
  useEffect(() => {
    if (!isOpen) return

    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose()
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleEsc)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleEsc)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    // 어두운 반투명 + 흐림 배경. 배경 클릭 시 닫힘.
    <div
      className="modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={dict.privacyPolicy.modalAriaLabel}
    >
      {/* 본문 카드. 내부 클릭이 배경 닫힘으로 전파되지 않도록 차단. */}
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        {/* 헤더: 제목 + 닫기 (스크롤 시 고정) */}
        <div className="modal-header">
          <h2 className="modal-title">{dict.privacyPolicy.title}</h2>
          <button type="button" className="modal-close" onClick={onClose} aria-label={dict.privacyPolicy.closeLabel}>
            ×
          </button>
        </div>

        {/* 본문: 스크롤 영역 */}
        <div className="modal-body">
          {dict.locale === 'en' ? (
            <>
              <p className="modal-muted">
                This English version is provided for the convenience of users and is a translation
                of the original Korean-language Privacy Policy. In the event of any conflict or
                inconsistency between this translation and the Korean original, the Korean original
                shall prevail. This Privacy Policy is governed by, and interpreted in accordance
                with, the laws of the Republic of Korea.
              </p>
              <br />
              <p>
                EQUALTABLE Inc. (the &quot;Company&quot;) establishes and discloses this Privacy
                Policy pursuant to Article 30 of the Personal Information Protection Act of the
                Republic of Korea, in order to protect the personal information of data subjects and
                to handle related grievances promptly and smoothly.
              </p>
              <p className="modal-muted">
                This website (the NEWED brand introduction site) does not provide account
                registration, login, or payment functions, and does not separately collect
                information that directly identifies users (such as name, contact details, or
                payment information). The Company automatically collects cookie-based
                pseudonymized/anonymous information for the purpose of analyzing website usage
                behavior and measuring advertising performance.
              </p>

              <section>
                <h3>Article 1 (Items of Personal Information Collected and Purpose of Processing)</h3>
                <p>
                  In the course of visits to and use of the website, the following information may be
                  automatically generated and collected.
                </p>
                <ul>
                  <li>
                    <strong>Automatically collected items</strong>: cookies, IP address, date/time and
                    duration of visit, page view and navigation history, referral path,
                    device/browser information (User-Agent)
                  </li>
                  <li>
                    <strong>Purpose of processing</strong>: statistical analysis of website usage
                    behavior for service/content improvement, and measurement of advertising
                    performance and marketing optimization (including remarketing)
                  </li>
                </ul>
                <p className="modal-muted">
                  ※ The above information is collected through Google Analytics 4 (GA4) and the Meta
                  Pixel, as cookie- and similar-identifier-based pseudonymized information, and is not
                  used to directly identify a specific individual.
                </p>
                <p className="modal-muted">
                  ※ The Meta Pixel&apos;s &quot;Automatic Advanced Matching&quot; feature may be
                  applied. If a user enters an email address, phone number, or similar information
                  into a form on the website, that information may be{' '}
                  <strong>encrypted (hashed) using SHA-256</strong> in the browser before being
                  transmitted to Meta for advertising conversion measurement purposes; the
                  unencrypted original text is not transmitted to Meta. Sensitive information such as
                  financial, health, or government-issued ID information is excluded from
                  transmission.
                </p>
              </section>

              <section>
                <h3>Article 2 (Retention and Use Period of Personal Information)</h3>
                <p>
                  Automatically collected behavioral information is retained for up to 14 months from
                  the time of collection, in accordance with the default settings of Google Analytics
                  4, after which it is automatically deleted.
                </p>
              </section>

              <section>
                <h3>Article 3 (Provision to Third Parties and Overseas Transfer of Personal Information)</h3>
                <p>
                  For the purposes of statistical analysis and advertising performance measurement,
                  the Company entrusts the processing of personal information to the following
                  external services, in the course of which information may be transferred overseas.
                </p>
                <p className="modal-muted">① Website usage analytics (Google Analytics 4)</p>
                <ul>
                  <li>Recipient: Google LLC</li>
                  <li>
                    Recipient country and timing/method of transfer: Google data centers, including
                    those in the United States / transmitted over the network at the time information
                    is collected
                  </li>
                  <li>
                    Items transferred: the automatically collected items under Article 1 (including
                    cookie-based anonymous identifiers)
                  </li>
                  <li>
                    Recipient&apos;s purpose of use and retention period: analysis of website usage
                    statistics / up to 14 months
                  </li>
                  <li>
                    Google Privacy Policy:{' '}
                    <a
                      href="https://policies.google.com/privacy"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      https://policies.google.com/privacy
                    </a>
                  </li>
                </ul>
                <p className="modal-muted">② Advertising conversion measurement and remarketing (Meta Pixel)</p>
                <ul>
                  <li>Recipient: Meta Platforms, Inc. (formerly Facebook)</li>
                  <li>
                    Recipient country and timing/method of transfer: Meta data centers, including
                    those in the United States / transmitted over the network at the time information
                    is collected
                  </li>
                  <li>
                    Items transferred: the automatically collected items under Article 1 (cookies,
                    similar identifiers, advertising identifiers, etc.) and, where Automatic Advanced
                    Matching applies, the hashed value of contact information entered by the user
                  </li>
                  <li>
                    Recipient&apos;s purpose of use and retention period: advertising performance
                    measurement, conversion optimization, and remarketing / for the period set out in
                    Meta&apos;s policies
                  </li>
                  <li>
                    Meta Privacy Policy:{' '}
                    <a
                      href="https://www.facebook.com/privacy/policy"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      https://www.facebook.com/privacy/policy
                    </a>
                  </li>
                </ul>
              </section>

              <section>
                <h3>Article 4 (Installation, Operation, and Refusal of Cookies)</h3>
                <p>
                  The Company uses &quot;cookies&quot; for the analysis of usage behavior. A cookie is
                  a small piece of information sent by the website server to a user&apos;s browser.
                  Users may refuse the collection of cookies by the following methods.
                </p>
                <ul>
                  <li>
                    Refusing cookie storage by changing browser settings (browser settings &gt;
                    privacy/cookies menu)
                  </li>
                  <li>
                    Installing the Google Analytics opt-out browser add-on:{' '}
                    <a
                      href="https://tools.google.com/dlpage/gaoptout"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      https://tools.google.com/dlpage/gaoptout
                    </a>
                  </li>
                  <li>
                    Opting out of Meta personalized advertising: through Meta account advertising
                    settings (Facebook/Instagram), or through pages such as{' '}
                    <a
                      href="https://www.youronlinechoices.eu/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      https://www.youronlinechoices.eu/
                    </a>{' '}
                    that allow opt-out of behavior-based personalized advertising
                  </li>
                </ul>
                <p className="modal-muted">
                  ※ Refusing to store cookies does not restrict use of the content on this website in
                  any way.
                </p>
              </section>

              <section>
                <h3>Article 5 (Rights and Obligations of Data Subjects and How to Exercise Them)</h3>
                <p>
                  A data subject may, at any time, request the Company to access, correct, delete, or
                  suspend the processing of their personal information, and the Company will take
                  action without delay in accordance with applicable law. Such requests may be made in
                  writing, by phone, or by email to the Data Protection Officer designated in Article
                  7 below.
                </p>
              </section>

              <section>
                <h3>Article 6 (Measures to Ensure the Security of Personal Information)</h3>
                <p>
                  On the premise that the information collected is anonymous statistical information,
                  the Company takes measures necessary to ensure security, including restricting data
                  access rights for the external analytics service (GA4) to a minimum number of
                  personnel and transmitting information through secure connections (HTTPS).
                </p>
              </section>

              <section>
                <h3>Article 7 (Data Protection Officer)</h3>
                <p>
                  The Company designates the following Data Protection Officer, who oversees matters
                  related to the processing of personal information and handles inquiries and
                  complaints from data subjects.
                </p>
                <ul>
                  <li>Name: Hee-sun Kim</li>
                  <li>Title: Manager</li>
                  <li>Phone: +82-70-7954-3783</li>
                  <li>Email: newed@equaltable.net</li>
                </ul>
              </section>

              <section>
                <h3>Article 8 (Remedies for Infringement of Rights)</h3>
                <p>
                  A data subject may apply to the following organizations for dispute resolution or
                  consultation in order to obtain remedy for an infringement of personal information.
                  Please note that these are agencies of the Republic of Korea, which is the
                  jurisdiction governing this Privacy Policy; their phone numbers are domestic Korean
                  numbers.
                </p>
                <ul>
                  <li>
                    Personal Information Infringement Report Center (Korea Internet &amp; Security
                    Agency, KISA): 118 (no area code, within Korea) / privacy.kisa.or.kr
                  </li>
                  <li>
                    Personal Information Dispute Mediation Committee: 1833-6972 (within Korea) /
                    www.kopico.go.kr
                  </li>
                  <li>
                    Cyber Investigation Division, Supreme Prosecutors&apos; Office: 1301 (no area
                    code, within Korea) / www.spo.go.kr
                  </li>
                  <li>Cyber Bureau, National Police Agency: 182 (no area code, within Korea) / ecrm.police.go.kr</li>
                </ul>
              </section>

              <section>
                <h3>Article 9 (Effective Date and Amendment of the Privacy Policy)</h3>
                <p>
                  This Privacy Policy is effective as of {EFFECTIVE_DATE_EN}. If any content is added,
                  removed, or revised due to changes in applicable law or Company policy, we will
                  announce the changes on this page.
                </p>
              </section>
              <br />
              <p className="modal-note">Date of announcement / Effective date: {EFFECTIVE_DATE_EN}</p>
            </>
          ) : dict.locale === 'ja' ? (
            <>
              <p className="modal-muted">
                本日本語版は、利用者の便宜のために提供するもので、韓国語で作成されたプライバシーポリシー原文の翻訳です。本翻訳と韓国語原文との間に齟齬がある場合は、韓国語原文が優先します。本プライバシーポリシーは大韓民国の法律に準拠し、これに従って解釈されます。
              </p>
              <br />
              <p className="modal-muted">
                個人情報保護法（APPI）の適用に関するお知らせ:
                <br />
                当社は大韓民国法人ですが、日本国内のQoo10等を通じて日本在住の方に商品を提供していることに関連し、日本にいる方を本人とする個人情報を取り扱う場合があります。この場合、日本の個人情報の保護に関する法律（以下「個人情報保護法」）が域外適用されることがあるため、本ページでは同法が求める開示事項（外国にある第三者への提供に関する事項等）を日本在住の利用者向けに補足しています。
              </p>
              <br />
              <p>
                EQUALTABLE Inc.（以下「当社」）は、大韓民国の個人情報保護法第30条に基づき、情報主体の個人情報を保護し、これに関する苦情を迅速かつ円滑に処理できるよう、以下のとおりプライバシーポリシーを策定・公開します。
              </p>
              <p className="modal-muted">
                本サイト（NEWEDブランド紹介ページ）は、会員登録・ログイン・決済機能を提供しておらず、利用者を直接識別できる情報（氏名、連絡先、決済情報等）の入力を別途求めて収集することはありません。当社は、ウェブサイトの利用行動分析および広告効果測定のために、Cookieに基づく仮名・匿名情報を自動的に収集します。
              </p>

              <section>
                <h3>第1条（収集する個人情報の項目および取扱いの目的）</h3>
                <p>
                  当社は、ウェブサイトの訪問・利用の過程で、以下の情報が自動的に生成・収集される場合があります。
                </p>
                <ul>
                  <li>
                    <strong>自動収集項目</strong>：Cookie、IPアドレス、訪問日時および滞在時間、ページ閲覧・移動履歴、流入経路、端末・ブラウザ情報（User-Agent）
                  </li>
                  <li>
                    <strong>取扱いの目的</strong>：ウェブサイト利用行動の統計分析によるサービス・コンテンツの改善、広告効果測定およびマーケティングの最適化（リマーケティングを含む）
                  </li>
                </ul>
                <p className="modal-muted">
                  ※上記の情報はGoogle Analytics 4（GA4）およびMetaピクセル（Meta Pixel）を通じて収集され、Cookie・類似識別子に基づく仮名情報として、特定の個人を直接識別する用途には利用されません。
                </p>
                <p className="modal-muted">
                  ※Metaピクセルの「自動高度マッチング（Automatic Advanced Matching）」機能が適用される場合があります。利用者がウェブサイトの入力欄にメールアドレス・電話番号等を入力した場合、当該情報はブラウザ上でSHA-256方式により暗号化（ハッシュ化）された後、広告コンバージョン測定の目的でMetaに送信されることがあり、暗号化前の原文がMetaに送信されることはありません。金融・健康・政府発行の身分証明情報等のセンシティブ情報は、送信対象から除外されます。
                </p>
              </section>

              <section>
                <h3>第2条（個人情報の保有および利用期間）</h3>
                <p>
                  自動収集された行動情報は、Google Analytics 4の初期設定に従い、収集時点から最大14か月間保管された後、自動的に削除されます。
                </p>
              </section>

              <section>
                <h3>第3条（個人情報の第三者提供および外国にある第三者への提供）</h3>
                <p>
                  当社は、統計分析および広告効果測定のため、以下のとおり個人情報の取扱いを外部サービスに委託しており、その過程で情報が外国に移転される場合があります。関連する開示事項（移転先の国名、当該国における個人情報保護制度に関する情報、提供を受ける者が講ずる保護措置に関する情報）は以下のとおりです。
                </p>
                <p className="modal-muted">① ウェブサイト利用統計分析（Google Analytics 4）</p>
                <ul>
                  <li>提供を受ける者：Google LLC</li>
                  <li>
                    移転先の国・移転の時期および方法：アメリカ合衆国等にあるGoogleのデータセンター／情報収集時にネットワークを通じて送信
                  </li>
                  <li>
                    移転される項目：第1条の自動収集項目（Cookieに基づく匿名識別子を含む）
                  </li>
                  <li>
                    提供を受ける者における利用目的および保有期間：ウェブサイト利用統計分析／最大14か月
                  </li>
                  <li>
                    移転先国における個人情報保護制度に関する情報：アメリカ合衆国は、日本の個人情報保護委員会が「個人情報保護制度に相当する水準にあると認める国」として指定した国には該当しません。もっとも、Googleは後述の保護措置を自ら講じています。
                  </li>
                  <li>
                    提供を受ける者が講ずる保護措置：Googleは、子会社・関係会社の別を問わず、プライバシーポリシーに定める共通の個人情報保護対策を適用しており、日本の個人情報保護法が適用される個人情報取扱事業者と同等の体制を整備しているとしています。
                  </li>
                  <li>
                    Googleのプライバシーポリシー：{' '}
                    <a
                      href="https://policies.google.com/privacy"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      https://policies.google.com/privacy
                    </a>
                  </li>
                  <li>
                    Googleの日本のユーザー向け法定表示事項：{' '}
                    <a
                      href="https://policies.google.com/privacy/additional?gl=jp"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      https://policies.google.com/privacy/additional?gl=jp
                    </a>
                  </li>
                </ul>
                <p className="modal-muted">② 広告コンバージョン測定およびリマーケティング（Metaピクセル）</p>
                <ul>
                  <li>提供を受ける者：Meta Platforms, Inc.（旧Facebook）</li>
                  <li>
                    移転先の国・移転の時期および方法：アメリカ合衆国等にあるMetaのデータセンター／情報収集時にネットワークを通じて送信
                  </li>
                  <li>
                    移転される項目：第1条の自動収集項目（Cookie・類似識別子、広告識別子等）および自動高度マッチング適用時に利用者が入力した連絡先情報のハッシュ値
                  </li>
                  <li>
                    提供を受ける者における利用目的および保有期間：広告効果測定・コンバージョン最適化およびリマーケティング／Metaのポリシーに定める期間
                  </li>
                  <li>
                    移転先国における個人情報保護制度に関する情報：アメリカ合衆国は、日本の個人情報保護委員会が指定する水準相当国には該当しません。
                  </li>
                  <li>
                    提供を受ける者が講ずる保護措置：Metaは、標準契約条項（SCC）等、適用法令が求める保護措置を国際的なデータ移転に適用しているとしています。
                  </li>
                  <li>
                    Metaのプライバシーポリシー：{' '}
                    <a
                      href="https://www.facebook.com/privacy/policy"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      https://www.facebook.com/privacy/policy
                    </a>
                  </li>
                </ul>
              </section>

              <section>
                <h3>第4条（Cookieの設置・運営および拒否）</h3>
                <p>
                  当社は、利用行動分析のために「Cookie」を使用します。Cookieは、ウェブサイトのサーバーが利用者のブラウザに送信する小さな情報であり、利用者は以下の方法でCookieの収集を拒否することができます。
                </p>
                <ul>
                  <li>
                    ブラウザの設定変更によるCookie保存の拒否（各ブラウザの設定＞プライバシー／Cookieメニュー）
                  </li>
                  <li>
                    Google Analyticsオプトアウトアドオンのインストール：{' '}
                    <a
                      href="https://tools.google.com/dlpage/gaoptout"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      https://tools.google.com/dlpage/gaoptout
                    </a>
                  </li>
                  <li>
                    Metaのパーソナライズ広告の拒否：Metaアカウントの広告設定（Facebook／Instagram）、または{' '}
                    <a
                      href="https://www.youronlinechoices.eu/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      https://www.youronlinechoices.eu/
                    </a>{' '}
                    等、行動情報に基づくパーソナライズ広告の拒否ページの利用
                  </li>
                </ul>
                <p className="modal-muted">
                  ※Cookieの保存を拒否しても、本サイトのコンテンツ利用が制限されることはありません。
                </p>
              </section>

              <section>
                <h3>第5条（情報主体の権利・義務およびその行使方法）</h3>
                <p>
                  情報主体は、当社に対していつでも個人情報の閲覧・訂正・削除・処理停止を求めることができ、当社は関係法令に従い遅滞なく対応します。お申し出は、下記第7条の個人情報保護責任者宛てに、書面、電話、電子メール等の方法で行うことができます。
                </p>
              </section>

              <section>
                <h3>第6条（個人情報の安全性確保のための措置）</h3>
                <p>
                  当社は、収集する情報が匿名の統計情報であることを前提に、外部分析サービス（GA4）へのデータアクセス権限を最小限の担当者に制限し、安全な接続（HTTPS）により情報を送信するなど、安全性確保のために必要な措置を講じています。
                </p>
              </section>

              <section>
                <h3>第7条（個人情報保護責任者）</h3>
                <p>
                  当社は、個人情報の取扱いに関する業務を統括し、情報主体からの問い合わせ・苦情を処理するため、以下のとおり個人情報保護責任者を指定しています。
                </p>
                <ul>
                  <li>氏名：Hee-sun Kim</li>
                  <li>役職：マネージャー</li>
                  <li>連絡先：+82-70-7954-3783</li>
                  <li>メール：newed@equaltable.net</li>
                </ul>
              </section>

              <section>
                <h3>第8条（権利侵害の救済方法）</h3>
                <p>
                  情報主体は、個人情報侵害による救済を受けるため、下記の機関に紛争解決や相談を申し立てることができます。下記の韓国の機関の電話番号は韓国国内向けのため、日本国内からはご利用いただけない場合があります。日本在住の方は、あわせて下記の日本の個人情報保護委員会にもご相談いただけます。
                </p>
                <p className="modal-muted">大韓民国の機関</p>
                <ul>
                  <li>個人情報侵害申告センター（韓国インターネット振興院）：118（韓国国内のみ）／privacy.kisa.or.kr</li>
                  <li>個人情報紛争調整委員会：1833-6972（韓国国内のみ）／www.kopico.go.kr</li>
                  <li>大検察庁サイバー捜査課：1301（韓国国内のみ）／www.spo.go.kr</li>
                  <li>警察庁サイバー捜査局：182（韓国国内のみ）／ecrm.police.go.kr</li>
                </ul>
                <p className="modal-muted">日本の機関</p>
                <ul>
                  <li>
                    個人情報保護委員会 個人情報保護法相談ダイヤル：03-6457-9849（平日9:30～17:30、土日祝日および年末年始を除く）／{' '}
                    <a
                      href="https://www.ppc.go.jp/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      https://www.ppc.go.jp/
                    </a>
                  </li>
                </ul>
              </section>

              <section>
                <h3>第9条（プライバシーポリシーの施行および変更）</h3>
                <p>
                  本プライバシーポリシーは{EFFECTIVE_DATE_JA}から適用されます。法令および方針の変更に伴い内容が追加・削除・修正される場合、変更事項は本ページを通じて告知します。
                </p>
              </section>
              <br />
              <p className="modal-note">公告日／施行日：{EFFECTIVE_DATE_JA}</p>
            </>
          ) : (
            <>
              <p>
                (주)이퀄테이블(이하 &ldquo;회사&rdquo;)은 「개인정보 보호법」 제30조에 따라
                정보주체의 개인정보를 보호하고 이와 관련한 고충을 신속하고 원활하게 처리할 수
                있도록 다음과 같이 개인정보 처리방침을 수립·공개합니다.
              </p>
              <p className="modal-muted">
                본 사이트(NEWED 브랜드 소개 페이지)는 회원가입·로그인·결제 기능을 제공하지
                않으며, 이용자를 직접 식별할 수 있는 정보(성명, 연락처, 결제정보 등)를 별도로
                입력받아 수집하지 않습니다. 회사는 웹사이트 이용 행태 분석 및 광고 성과 측정을
                위하여 쿠키 기반의 가명·익명 정보를 자동으로 수집합니다.
              </p>

              <section>
                <h3>제1조 (수집하는 개인정보 항목 및 처리 목적)</h3>
                <p>
                  회사는 웹사이트 방문 및 이용 과정에서 아래의 정보가 자동으로 생성·수집될 수
                  있습니다.
                </p>
                <ul>
                  <li>
                    <strong>자동 수집 항목</strong> : 쿠키, IP 주소, 방문 일시 및 체류 시간,
                    페이지 조회·이동 기록, 접속 경로, 기기·브라우저 정보(User-Agent)
                  </li>
                  <li>
                    <strong>처리 목적</strong> : 웹사이트 이용 행태 통계 분석을 통한 서비스·콘텐츠
                    개선, 광고 성과 측정 및 마케팅 최적화(리마케팅 포함)
                  </li>
                </ul>
                <p className="modal-muted">
                  ※ 위 정보는 Google Analytics 4(GA4) 및 Meta 픽셀(Meta Pixel)을 통해 수집되며,
                  쿠키·유사식별자 기반의 가명정보로서 특정 개인을 직접 식별하는 용도로 이용되지
                  않습니다.
                </p>
                <p className="modal-muted">
                  ※ Meta 픽셀의 &lsquo;자동 고급 매칭(Automatic Advanced Matching)&rsquo; 기능이
                  적용될 수 있습니다. 이용자가 웹사이트 입력란에 이메일·전화번호 등을 입력하는 경우,
                  해당 정보는 브라우저에서 <strong>SHA-256 방식으로 암호화(해시)</strong>된 뒤 광고
                  전환 측정 목적으로 Meta에 전송될 수 있으며, 암호화 전 원문은 Meta로 전송되지
                  않습니다. 금융·건강·정부발급 신분증 등 민감정보는 전송 대상에서 제외됩니다.
                </p>
              </section>

              <section>
                <h3>제2조 (개인정보의 보유 및 이용 기간)</h3>
                <p>
                  자동 수집된 행태정보는 Google Analytics 4의 기본 설정에 따라 수집으로부터{' '}
                  <strong>최대 14개월</strong> 보관 후 자동 삭제됩니다.
                </p>
              </section>

              <section>
                <h3>제3조 (개인정보의 제3자 제공 및 국외 이전)</h3>
                <p>
                  회사는 통계 분석 및 광고 성과 측정을 위해 다음과 같이 개인정보 처리를 외부
                  서비스에 위탁하며, 이 과정에서 정보가 국외로 이전될 수 있습니다.
                </p>
                <p className="modal-muted">① 웹사이트 이용 통계 분석 (Google Analytics 4)</p>
                <ul>
                  <li>
                    <strong>이전받는 자</strong> : Google LLC
                  </li>
                  <li>
                    <strong>이전 국가 및 일시·방법</strong> : 미국 등 Google 데이터센터 / 정보
                    수집 시점에 네트워크를 통해 전송
                  </li>
                  <li>
                    <strong>이전 항목</strong> : 제1조의 자동 수집 항목(쿠키 기반 익명 식별자
                    포함)
                  </li>
                  <li>
                    <strong>이전받는 자의 이용 목적 및 보유 기간</strong> : 웹사이트 이용 통계
                    분석 / 최대 14개월
                  </li>
                  <li>
                    <strong>Google 개인정보처리방침</strong> :{' '}
                    <a
                      href="https://policies.google.com/privacy"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      policies.google.com/privacy
                    </a>
                  </li>
                </ul>
                <p className="modal-muted">② 광고 전환 측정 및 리마케팅 (Meta 픽셀)</p>
                <ul>
                  <li>
                    <strong>이전받는 자</strong> : Meta Platforms, Inc. (구 Facebook)
                  </li>
                  <li>
                    <strong>이전 국가 및 일시·방법</strong> : 미국 등 Meta 데이터센터 / 정보 수집
                    시점에 네트워크를 통해 전송
                  </li>
                  <li>
                    <strong>이전 항목</strong> : 제1조의 자동 수집 항목(쿠키·유사식별자, 광고
                    식별값 등) 및 자동 고급 매칭 적용 시 이용자가 입력한 연락처 정보의
                    암호화(해시)값
                  </li>
                  <li>
                    <strong>이전받는 자의 이용 목적 및 보유 기간</strong> : 광고 성과 측정·전환
                    최적화 및 리마케팅 / Meta의 정책에 따른 기간
                  </li>
                  <li>
                    <strong>Meta 개인정보처리방침</strong> :{' '}
                    <a
                      href="https://www.facebook.com/privacy/policy"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      facebook.com/privacy/policy
                    </a>
                  </li>
                </ul>
              </section>

              <section>
                <h3>제4조 (쿠키의 설치·운영 및 거부)</h3>
                <p>
                  회사는 이용 행태 분석을 위해 &lsquo;쿠키(cookie)&rsquo;를 사용합니다. 쿠키는
                  웹사이트 서버가 이용자의 브라우저에 보내는 소량의 정보로, 이용자는 다음의
                  방법으로 쿠키 수집을 거부할 수 있습니다.
                </p>
                <ul>
                  <li>
                    브라우저 설정 변경을 통한 쿠키 저장 거부 (브라우저별 설정 &gt; 개인정보/쿠키
                    메뉴)
                  </li>
                  <li>
                    Google Analytics 차단 부가기능 설치 :{' '}
                    <a
                      href="https://tools.google.com/dlpage/gaoptout"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      tools.google.com/dlpage/gaoptout
                    </a>
                  </li>
                  <li>
                    Meta 맞춤 광고 수신 거부 : Meta 계정의 광고 설정(Facebook/Instagram) 또는{' '}
                    <a
                      href="https://www.youronlinechoices.eu/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      youronlinechoices.eu
                    </a>{' '}
                    등 행태정보 기반 맞춤형 광고 거부 페이지 이용
                  </li>
                </ul>
                <p className="modal-muted">
                  ※ 쿠키 저장을 거부하더라도 본 사이트 콘텐츠 이용에는 제한이 없습니다.
                </p>
              </section>

              <section>
                <h3>제5조 (정보주체의 권리·의무 및 행사 방법)</h3>
                <p>
                  정보주체는 회사에 대해 언제든지 개인정보 열람·정정·삭제·처리정지를 요구할 수
                  있으며, 회사는 관련 법령에 따라 지체 없이 조치합니다. 요청은 아래 제7조의
                  개인정보 보호책임자에게 서면, 전화, 전자우편 등을 통해 하실 수 있습니다.
                </p>
              </section>

              <section>
                <h3>제6조 (개인정보의 안전성 확보조치)</h3>
                <p>
                  회사는 수집되는 정보가 익명 통계정보임을 전제로, 외부 분석 서비스(GA4)의
                  데이터 접근 권한을 최소한의 담당자로 제한하고, 보안 접속(HTTPS)을 통해 정보를
                  전송하는 등 안전성 확보에 필요한 조치를 취하고 있습니다.
                </p>
              </section>

              <section>
                <h3>제7조 (개인정보 보호책임자)</h3>
                <p>
                  회사는 개인정보 처리에 관한 업무를 총괄하고 정보주체의 문의·불만을 처리하기
                  위하여 아래와 같이 개인정보 보호책임자를 지정하고 있습니다.
                </p>
                <ul>
                  <li>성명 : 김희선</li>
                  <li>직책 : 매니저</li>
                  <li>연락처 : 070-7954-3783</li>
                  <li>이메일 : newed@equaltable.net</li>
                </ul>
              </section>

              <section>
                <h3>제8조 (권익침해 구제 방법)</h3>
                <p>
                  정보주체는 개인정보 침해로 인한 구제를 받기 위하여 아래 기관에 분쟁 해결이나
                  상담을 신청할 수 있습니다.
                </p>
                <ul>
                  <li>개인정보 침해신고센터 (한국인터넷진흥원) : 국번 없이 118 / privacy.kisa.or.kr</li>
                  <li>개인정보 분쟁조정위원회 : 1833-6972 / www.kopico.go.kr</li>
                  <li>대검찰청 사이버수사과 : 국번 없이 1301 / www.spo.go.kr</li>
                  <li>경찰청 사이버수사국 : 국번 없이 182 / ecrm.police.go.kr</li>
                </ul>
              </section>

              <section>
                <h3>제9조 (개인정보 처리방침의 시행 및 변경)</h3>
                <p>
                  본 개인정보 처리방침은 {EFFECTIVE_DATE}부터 적용됩니다. 법령 및 방침의 변경에
                  따라 내용이 추가·삭제·수정될 경우, 변경 사항은 본 페이지를 통해 공지합니다.
                </p>
              </section>
              <br />
              <p className="modal-note">공고일자 / 시행일자 : {EFFECTIVE_DATE}</p>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
