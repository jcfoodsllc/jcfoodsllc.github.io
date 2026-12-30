import { mdMenu, viviMenu } from '../data/menu.js'

function MenuGroup({ group, md }) {
  return (
    <div className={`menu-group${md ? ' md' : ''}`}>
      <div className="menu-group-head">
        <h4>{group.group}</h4>
        <span>{group.tag}</span>
      </div>
      {group.note && <p className="menu-group-note">{group.note}</p>}
      <ul className="menu-items">
        {group.items.map((item) => (
          <li className="menu-item" key={item.name}>
            {/* photo placeholder — real photos coming soon */}
            <span
              className="menu-item-photo"
              role="img"
              aria-label={`${item.name} — photo coming soon`}
            >
              <span className="cam" aria-hidden="true">📷</span>
              <span>Photo Soon</span>
            </span>
            <div className="menu-item-content">
              <div className="menu-item-top">
                <h5>{item.name}</h5>
                {item.pills?.map((pill) => (
                  <span className={`menu-pill${md ? ' yellow' : ' pink'}`} key={pill}>
                    {pill}
                  </span>
                ))}
              </div>
              {item.desc && <p>{item.desc}</p>}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Menu() {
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

        {/* ----- MD Fried Chicken ----- */}
        <div className="menu-brand-block">
          <div className="menu-brand-title">
            <span className="pill pill-yellow">🍗 The Chicken Side</span>
            <h3>MD Fried Chicken</h3>
          </div>
          <p className="menu-tagline">
            Double-fried. Seasoned to order. Never waiting.
          </p>
          {mdMenu.map((g) => <MenuGroup key={g.group} group={g} md />)}
        </div>

        {/* ----- Vivi Bubble Tea ----- */}
        <div className="menu-brand-block">
          <div className="menu-brand-title">
            <span className="pill pill-pink">🧋 The Tea Side</span>
            <h3>Vivi Bubble Tea</h3>
          </div>
          <p className="menu-tagline">
            Shaken, not played with. Choose your sugar, choose your chew.
          </p>
          {viviMenu.map((g) => <MenuGroup key={g.group} group={g} />)}
        </div>

        {/* ----- real menu photos from the folder assets ----- */}
        <div className="menu-photos">
          <h2>Current Deals</h2>
          <figure>
            <img src="./assets/menu-photo-1.jpg" alt="Menu board page 1" loading="lazy" />
            <figcaption>MD Chicken Official Menu</figcaption>
          </figure>
          <figure>
            <img src="./assets/menu-photo-2.jpg" alt="Menu board page 2" loading="lazy" />
            <figcaption>Vivi Bubble Tea Official Menu</figcaption>
          </figure>
        </div>

        <p className="menu-note">
          *Photos coming soon. Items and availability confirmed with Vivi Bubble
          Tea® and MD Fried Chicken® before opening.
        </p>
      </div>
    </section>
  )
}