import { promos } from '../data/menu.js'

// Scrolling promo banner — content is duplicated so the
// translateX(-50%) loop is seamless. Hover pauses it.
export default function Marquee() {
  const items = [...promos, ...promos]
  return (
    <div className="marquee" aria-label="Promotions">
      <div className="marquee-track">
        {items.map((p, i) => (
          <span className="marquee-item" key={i}>{p}</span>
        ))}
      </div>
    </div>
  )
}