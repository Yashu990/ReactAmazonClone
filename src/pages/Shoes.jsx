import React from 'react'
import Navbar from '../components/Navbar'

function Shoes() {
  return (
    <div>
      <Navbar/>
      <div>
      <img src="src\assets\images\photo5.jpg" alt="Shoes" />
      <p className="font-medium mt-2">Shoes under $50</p>
    </div>
    </div>
  )
}

export default Shoes