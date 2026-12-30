import OrderButton from './OrderButton.jsx'

export default function Order() {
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
        <OrderButton className="btn btn-pink btn-big">
          🍗 Order Now 🧋
        </OrderButton>
        <p className="order-sub">
          Online ordering coming soon · Call <a href="tel:7818888089">(781) 888 - 8089</a> in the meantime
        </p>
      </div>
    </section>
  )
}