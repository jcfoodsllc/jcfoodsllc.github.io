import OrderButton from './OrderButton.jsx'

export default function Nav() {
  return (
    <nav className="nav">
      <div className="nav-inner">
        <a href="#top" className="nav-logo" aria-label="Vivi x MD home">
          <img src="./assets/md_logo.png" alt="MD Fried Chicken logo" className="logo-badge badge-yellow" />
          <span className="hero-x">×</span>
          <img src="./assets/vivi_logo.png" alt="Vivi Bubble Tea logo" className="logo-badge badge-pink" />
        </a>
        <ul className="nav-links">
          <li><a href="#menu">Menu</a></li>
          <li><a href="#family">The Family</a></li>
          <li><a href="#visit">Visit</a></li>
          <li><OrderButton className="nav-cta">Order Now</OrderButton></li>
        </ul>
      </div>
    </nav>
  )
}