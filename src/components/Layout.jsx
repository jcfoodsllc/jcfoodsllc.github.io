import Nav from './Nav.jsx'
import Marquee from './Marquee.jsx'
import Order from './Order.jsx'
import Footer from './Footer.jsx'

/** Shared page shell: nav + marquee on top, order section + footer below. */
export default function Layout({ children }) {
  return (
    <>
      <Nav />
      <Marquee />
      <main>{children}</main>
      <Marquee />
      <Order />
      <Footer />
    </>
  )
}