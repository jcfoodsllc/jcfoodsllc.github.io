export default function Hero() {
  return (
    <header className="hero" id="top">
      <div className="wrap">
        <div className="hero-flex">
          {/* ---- left: logos + text ---- */}
          <div className="hero-left">
            <span className="hero-kicker">Rockland, Massachusetts</span>
            <h1>
              <span className="yellow">Good food. </span><br/>
              <span className="pink">Good drinks.</span><br/> One delicious stop.
            </h1>
            <p className="hero-sub">
              Introducing the crispiest chicken in MA and the
              chewiest boba on the South Shore.
            </p>
            <div className="hero-ctas">
              {/* TODO: replace href with real order link once live */}
              <a href="#order" className="btn btn-pink">Order Now</a>
              <a href="#menu" className="btn btn-yellow">See the Menu</a>
            </div>
          </div>

          {/* ---- right: large photo ---- */}
          <div className="hero-right">
            <img
              src="/assets/chicken.gif"
              alt="Delicious fried chicken and bubble tea from Vivi x MD"
              className="hero-photo"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </header>
  )
}