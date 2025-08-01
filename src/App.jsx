import { useState } from 'react'
//import reactLogo from './assets/react.svg'
//
import './App.css'
import LandingPage from './stores/pages/LandingPage'
import Navbar from './stores/components/Navbar'
import { Routes, Route } from 'react-router-dom'
import Kitchen from './stores/components/Kitchen'
import MobilePage from './stores/pages/MobilePage'
import Watch from './stores/components/Watch'
import FurniturePage from './stores/pages/FurniturePage'
import KitchenPage from './stores/pages/KitchenPage'
import ComputersPage from './stores/pages/ComputersPage'
import AcPage from './stores/pages/AcPage'
import Watchpage from './stores/pages/Watchpage'
import MenPage from './stores/pages/MenPage'
import WomenPage from './stores/pages/WomenPage'
import MoblieSingle from './singles/MoblieSingle'
import UserCart from './UserCart'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Routes>
        <Route path='/' element={<LandingPage />} />
        <Route path='/mobiles' element={<MobilePage />} />
        <Route path='/kitchen' element={<KitchenPage />} />
        <Route path='/furniture' element={<FurniturePage />} />
        <Route path='/watches' element={<Watchpage />} />
        <Route path='/menfashion' element={<MenPage />} />
        <Route path='/womenfashion' element={<WomenPage />} />
        <Route path='/ac' element={<AcPage />} />
        <Route path='/computers' element={<ComputersPage />} />
        <Route path='/cart' element={<UserCart />} />
        <Route path='/signin' element={<Kitchen />} />
        <Route path='/signup' element={<Kitchen />} />
        <Route path='/search' element={<Kitchen />} />
        <Route  path='/mobile/:id' element={<MoblieSingle />} />
      </Routes>
    </>
  )
}

export default App
