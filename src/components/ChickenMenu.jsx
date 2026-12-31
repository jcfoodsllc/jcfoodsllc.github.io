import { mdMenu } from '../data/menu.js'
import Layout from './Layout.jsx'
import MenuGroup from './MenuGroup.jsx'

export default function ChickenMenu() {
  return (
    <Layout>
      <section className="section" id="menu">
        <div className="wrap">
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

          <p className="menu-back">
            <a href="/">← Back to the main page</a>
          </p>
        </div>
      </section>
    </Layout>
  )
}