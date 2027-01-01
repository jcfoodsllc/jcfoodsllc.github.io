import { viviMenu } from '../data/menu.js'
import Layout from './Layout.jsx'
import MenuGroup from './MenuGroup.jsx'

export default function TeaMenu() {
  return (
    <Layout>
      <section className="section" id="menu">
        <div className="wrap">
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
          <p className="menu-note">
            *Images are enlarged to show texture and detail. Do not use as reference for comparison between items.
          </p>
          <br/>

          <p className="menu-back">
            <a href="/">← Back to the main page</a>
          </p>
        </div>
      </section>
    </Layout>
  )
}