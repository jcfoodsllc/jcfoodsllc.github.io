import Nav from '../components/Nav.jsx'
import Marquee from '../components/Marquee.jsx'
import Hero from '../components/Hero.jsx'
import Menu from '../components/Menu.jsx'
import Family from '../components/Family.jsx'
import Visit from '../components/Visit.jsx'
import Order from '../components/Order.jsx'
import Footer from '../components/Footer.jsx'

export default function Home() {
  return (
    <>
      <Nav />
      <Marquee />
      <main>
        <Hero />
        <div className="awning" aria-hidden="true" />
        <Menu />
        <Family />
        <Visit />
        <Marquee />
        <Order />
      </main>
      <Footer />
    </>
  )
}