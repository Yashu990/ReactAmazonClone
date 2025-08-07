import React from 'react'
import Navbar from '../components/Navbar'

function Jeans() {
  return (
    <div>
        <Navbar/>
        <div>
        <img src="src\assets\images\photo2.jpg" alt="Jeans" />
      <p className="font-medium mt-2">Jeans under $50</p>
      </div>
    </div>
  )
}

export default Jeans