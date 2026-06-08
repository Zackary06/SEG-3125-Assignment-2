import { useState, useEffect } from 'react'
import NavBar from './components/NavBar'
import Home from './pages/Home'
import Services from './pages/Services'
import Booking from './pages/Booking'
import Contact from './pages/Contact'


export default function App() {
  const [page, setPage] = useState('home')

  const [preselectedService, setPreselectedService] = useState(null)


  const navigate = (to, serviceId = null) => {
    setPreselectedService(serviceId)
    setPage(to)
  }
  useEffect(() => { window.scrollTo(0, 0) }, [page])

  return (
    <>
      <NavBar page={page} navigate={navigate} />
      <main>
        {page === 'home' && <Home navigate={navigate} />}
        {page === 'services' && <Services navigate={navigate} />}
        {page === 'booking' && <Booking preselectedService={preselectedService} navigate={navigate} />}
        {page === 'contact' && <Contact />}
      </main>
    </>
  )
}
