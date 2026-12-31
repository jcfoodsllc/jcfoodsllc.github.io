import Home from './pages/Home.jsx'
import ChickenMenu from './components/ChickenMenu.jsx'
import TeaMenu from './components/TeaMenu.jsx'
import { useRoute, useHashScroll } from './router.js'

export default function App() {
  const path = useRoute()
  useHashScroll()

  if (path === '/chicken' || path === '/chicken/') return <ChickenMenu />
  if (path === '/tea' || path === '/tea/') return <TeaMenu />
  return <Home />
}