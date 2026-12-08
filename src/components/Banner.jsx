import { useEffect, useRef, useState } from 'react'
// 배너 이미지 — 로케일별로 다른 이미지를 쓸 수 있도록 src/assets/images/{kr,en,ja}/ 폴더에서
// 각각 import 합니다(폴더명 kr = ko 로케일). 지금은 세 폴더 전부 같은 이미지의 복사본입니다 —
// 나중에 로케일별 실제 배너가 나오면 해당 폴더의 파일만 교체하면 됩니다.
import banner1Ko from '../assets/images/kr/banner-1-615-210.png?url'
import banner1En from '../assets/images/en/banner-1-615-210.png?url'
import banner1Ja from '../assets/images/ja/banner-1-615-210.png?url'
import banner2Ko from '../assets/images/kr/banner-2-615-210.png?url'
import banner2En from '../assets/images/en/banner-2-615-210.png?url'
import banner2Ja from '../assets/images/ja/banner-2-615-210.png?url'
import banner3Ko from '../assets/images/kr/banner-3-615-210.png?url'
import banner3En from '../assets/images/en/banner-3-615-210.png?url'
import banner3Ja from '../assets/images/ja/banner-3-615-210.png?url'
import banner4Ko from '../assets/images/kr/banner-4-615-210.png?url'
import banner4En from '../assets/images/en/banner-4-615-210.png?url'
import banner4Ja from '../assets/images/ja/banner-4-615-210.png?url'

const banner1 = { ko: banner1Ko, en: banner1En, ja: banner1Ja }
const banner2 = { ko: banner2Ko, en: banner2En, ja: banner2Ja }
const banner3 = { ko: banner3Ko, en: banner3En, ja: banner3Ja }
const banner4 = { ko: banner4Ko, en: banner4En, ja: banner4Ja }

// 프로모션 배너 캐러셀 — 화살표 없이 드래그/스와이프로 넘기고, 하단 점으로 현재 위치 표시.
const bannersByLocale = [banner4, banner1, banner2, banner3]

// id: 섹션 추적(useSectionTracking)용 앵커
export default function Banner({ id, dict }) {
  const banners = bannersByLocale.map((b) => b[dict.locale] ?? b.ko)
  const [index, setIndex] = useState(0)     // 현재 배너 인덱스 (0 ~ len-1)
  const [dragPx, setDragPx] = useState(0)    // 드래그 중 이동량(px)
  const [dragging, setDragging] = useState(false)
  const startX = useRef(0)
  const viewportRef = useRef(null)

  // 5초마다 다음 배너로 자동 넘김 (마지막 → 처음 순환).
  // index 가 바뀔 때마다(수동 조작 포함) 타이머 리셋, 드래그 중에는 멈춤.
  useEffect(() => {
    if (dragging) return
    const timer = setTimeout(() => {
      setIndex((i) => (i + 1) % banners.length)
    }, 5000)
    return () => clearTimeout(timer)
  }, [index, dragging])

  const onPointerDown = (e) => {
    setDragging(true)
    startX.current = e.clientX
    e.currentTarget.setPointerCapture?.(e.pointerId)
  }
  const onPointerMove = (e) => {
    if (dragging) setDragPx(e.clientX - startX.current)
  }
  const onPointerUp = () => {
    if (!dragging) return
    const width = viewportRef.current?.offsetWidth ?? 1
    const threshold = width * 0.2   // 20% 이상 끌면 넘김
    if (dragPx > threshold) setIndex((i) => Math.max(0, i - 1))
    else if (dragPx < -threshold) setIndex((i) => Math.min(banners.length - 1, i + 1))
    setDragPx(0)
    setDragging(false)
  }

  return (
    <div className="banner-carousel" id={id}>
      <div
        className="banner-viewport"
        ref={viewportRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <div
          className="banner-track"
          style={{
            transform: `translateX(calc(${-index * 100}% + ${dragPx}px))`,
            transition: dragging ? 'none' : 'transform 0.4s ease',
          }}
        >
          {banners.map((img, i) => (
            <div className="banner-slide" key={i}>
              <img src={img} alt={`${dict.banner.slideAltPrefix} ${i + 1}`} draggable="false" />
            </div>
          ))}
        </div>
      </div>

      {/* 하단 점 인디케이터 — 활성=흰 원, 비활성=반투명 원. 화살표는 두지 않음 */}
      <div className="banner-dots">
        {banners.map((_, i) => (
          <button
            type="button"
            key={i}
            className={`banner-dot ${i === index ? 'active' : ''}`}
            onClick={() => setIndex(i)}
            aria-label={`${i + 1}${dict.banner.dotAriaLabelSuffix}`}
          />
        ))}
      </div>
    </div>
  )
}
