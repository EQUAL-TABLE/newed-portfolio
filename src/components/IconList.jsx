import { getIcons } from '../data/icons'
import { trackShopClick, trackInstagramClick, trackIconClick } from '../lib/analytics'
import { localizedPath } from '../lib/seoUrls'

// 아이콘 kind 별 추적: shop(카카오 전환) / instagram(문의 전환) / best(내부)
function trackIcon(icon) {
  if (icon.kind === 'shop') trackShopClick('icon', icon.to)
  else if (icon.kind === 'instagram') trackInstagramClick('icon', icon.to)
  else trackIconClick(icon.kind || icon.description)
}

export default function IconList({ dict }) {
  const icons = getIcons(dict)
  return (
    <div className="icons" id="icons">
      {icons.map((icon) => (
        <button
          type="button"
          key={icon.id}
          className="icon-item"
          onClick={() => {
            trackIcon(icon)
            const to = icon.kind === 'best' ? localizedPath(dict.locale, icon.to) : icon.to
            window.open(to, '_blank')
          }}
        >
          <div className="icon-circle">
            <img className="icon-img" src={icon.img} alt={icon.description} />
          </div>
          <span className="iconDescription">{icon.description}</span>
        </button>
      ))}
    </div>
  )
}
