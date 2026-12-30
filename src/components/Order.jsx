export default function Order() {
  // TODO: replace "#" with the real order link (online ordering / phone)
  // when it's ready — the user will provide it later.
  return (
    <section className="section order" id="order">
      <div className="wrap">
        <h2>
          Hungry? <span className="pink">Order Now.</span>
        </h2>
        <p>
          Crispy chicken and cold tea don’t wait around. Neither does
          the line around the block.
        </p>
        <a href="#order" className="btn btn-pink btn-big" aria-label="Order now — link coming soon">
          🍗 Order Now 🧋
        </a>
        <p className="order-sub">
          Online ordering coming soon · Call <a href="tel:7818888089">(781) 888 - 8089</a> in the meantime
        </p>
      </div>
    </section>
  )
}