// TODO: swap placeholder address/map for the real storefront location.
// Map embed points at Rockland, MA until the exact address is confirmed.
const MAP_EMBED_URL =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2957.488903561606!2d-70.9025983!3d42.1612227!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89e49e0921e992a3%3A0xfda40b48c3cdf460!2s936%20Hingham%20St%2C%20Rockland%2C%20MA%2002370!5e0!3m2!1sen!2sus!4v1798615381385!5m2!1sen!2sus'

export default function Visit() {
  return (
    <section className="section" id="visit">
      <div className="wrap">
        <div className="section-head">
          <span className="sticker">Visit Us</span>
          <h2>Come Get It Hot</h2>
          <p>
            Right in the heart of Rockland, Massachusetts. Pull up, park,
            eat, sip, repeat.
          </p>
        </div>

        <div className="visit-grid">
          {/* storefront picture placeholder — TODO: add real restaurant photo */}
          <div className="visit-card">
            <div className="visit-visual">
              <span className="soon-badge">Photo Soon</span>
              <span className="big-emoji" role="img" aria-label="restaurant">
                🏪
              </span>
            </div>
            <div className="visit-body">
              <h3>The Spot</h3>
              <p>
                Pink and yellow, corner of the neighborhood, smell of fried chicken from the parking lot. You’ll know it.
              </p>
            </div>
          </div>

          {/* Google Map */}
          <div className="visit-card">
            <iframe
              src={MAP_EMBED_URL}
              title="Vivi x MD location — Rockland, Massachusetts"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="visit-body">
              <h3>Find Us</h3>
              <p>
                936 Hingham Street Rockland, MA 02370 · <br />in the plaza between TKO Shea's and Season's Deli
              </p>
            </div>
          </div>
        </div>

        <div className="visit-details">
          <div className="visit-detail">
            <div className="icon" role="img" aria-label="location">📍</div>
            <h4>Address</h4>
            <p>
              936 Hingham Street,<br />
              Rockland, MA 02370
            </p>
          </div>
          <div className="visit-detail">
            <div className="icon" role="img" aria-label="clock">🕐</div>
            <h4>Hours</h4>
            <p>
              Mon–Thu 11am–9pm<br />
              Fri–Sat 11am–10pm<br />
              Sun 12pm–8pm
            </p>
          </div>
          <div className="visit-detail">
            <div className="icon" role="img" aria-label="phone">📞</div>
            <h4>Contact</h4>
            <p>
              <a href="tel:7818888089">(781) 888 - 8089</a><br />
              <a href="mailto:contact@jcfoodsllc.com">contact@jcfoodsllc.com</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}