export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <div className="footer-logo">
              <span className="yellow">MD</span> × <span className="pink">Vivi</span>
            </div>
            <p>
              MD Fried Chicken® & Vivi Bubble Tea® — a double-franchise
              family restaurant in Rockland, Massachusetts.
            </p>
          </div>

          <div>
            <h4>Address</h4>
            <p>
              936 Hingham Street<br />
              Rockland, MA 02370
            </p>
          </div>

          <div>
            <h4>Hours</h4>
            <div className="footer-hours-row"><span>Mon–Thu</span><span>11am–9pm</span></div>
            <div className="footer-hours-row"><span>Fri–Sat</span><span>11am–10pm</span></div>
            <div className="footer-hours-row"><span>Sun</span><span>12pm–9pm</span></div>
          </div>

          <div>
            <h4>Contact</h4>
            <ul>
              <li><a href="tel:7818888089">(781) 888 - 8089</a></li>
              <li><a href="mailto:contact@jcfoodsllc.com">contact@jcfoodsllc.com</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Vivi Tea and Md Chicken. All rights reserved.</span>
          <span>
            Vivi Bubble Tea® and MD Fried Chicken® are trademarks of their
            respective owners.
          </span>
        </div>
      </div>
    </footer>
  )
}