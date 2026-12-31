import { navigate } from '../router.js'

export default function Menu() {
  // SPA-navigate on plain clicks; let modifier-clicks open a new tab.
  const goTo = (path) => (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
    e.preventDefault()
    navigate(path)
  }

  return (
    <section className="section" id="menu">
      <div className="wrap">
        <div className="section-head">
          <span className="sticker">The Goods</span>
          <h2>The Menu</h2>
          <p>
            Fried chicken that cracks when you look at it. Tea worth
            crossing town for. That’s the deal. Everything else is extra.
          </p>
        </div>

        {/* ----- real menu photos from the folder assets — tap for the full breakdown ----- */}
        <div className="menu-photos">
          <figure className="menu-photo-link">
            <a href="/chicken" onClick={goTo('/chicken')} aria-label="See the full MD Fried Chicken menu">
              <img src="./assets/menu-photo-1.jpg" alt="Menu board page 1" loading="lazy" />
              <span className="menu-photo-go">See Menu Breakdown→</span>
            </a>
            <figcaption>MD Chicken Official Menu</figcaption>
          </figure>
          <figure className="menu-photo-link">
            <a href="/tea" onClick={goTo('/tea')} aria-label="See the full Vivi Bubble Tea menu">
              <img src="./assets/menu-photo-2.jpg" alt="Menu board page 2" loading="lazy" />
              <span className="menu-photo-go">See Menu Breakdown→</span>
            </a>
            <figcaption>Vivi Bubble Tea Official Menu</figcaption>
          </figure>
        </div>

        <p className="menu-note">
          *Items and availability are confirmed at the point of sale.
        </p>
      </div>
    </section>
  )
}