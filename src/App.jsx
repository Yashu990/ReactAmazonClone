import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import FirstTopBar from './components/FirstTopBar'
import HeroBanner from './components/HeroBanner'
import BannerSection from './components/BannerSection'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar />
      <FirstTopBar />
      <HeroBanner />
      <BannerSection />
    </>
  )
}

export default App
