import OrderButton from './OrderButton.jsx'
import { useRoute } from '../router.js'

export default function Nav() {
  const path = useRoute()
  const onHome = path === '/' || path === ''

  // On subpages the #anchors don't exist — send users back to the section
  // on the homepage instead.
  const home = (anchor) => (onHome ? `#${anchor}` : `/#${anchor}`)

  return (
    <nav className="nav">
      <div className="nav-inner">
        <a
          href={onHome ? '#top' : '/'}
          className="nav-logo"
          aria-label="MD x Vivi home"
        >
          <img src="./assets/md_logo.png" alt="MD Fried Chicken logo" className="logo-badge badge-yellow" />
          <span className="hero-x">×</span>
          <img src="./assets/vivi_logo.png" alt="Vivi Bubble Tea logo" className="logo-badge badge-pink" />
        </a>
        <ul className="nav-links">
          <li><a href={home('menu')}>Menu</a></li>
          <li><a href={home('family')}>The Family</a></li>
          <li><a href={home('visit')}>Visit</a></li>
          <li><OrderButton className="nav-cta">Order Now</OrderButton></li>
        </ul>
      </div>
    </nav>
  )
}