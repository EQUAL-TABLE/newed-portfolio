import { localizedPath } from '../lib/seoUrls'
import txtLogoBlack from '../assets/images/txtLogo_black.png?url'

// 없는 경로로 접근했을 때 보여주는 404 페이지.
export default function NotFound({ dict }) {
  return (
    <main className="content notfound">
      <img className="notfound-logo" src={txtLogoBlack} alt={dict.brandNameShort} />
      <h2 className="section-title">{dict.notFound.title}</h2>
      <p>{dict.notFound.description}</p>
      <a href={localizedPath(dict.locale, '/')}>{dict.notFound.backHome}</a>
    </main>
  )
}
