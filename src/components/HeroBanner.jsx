import React from 'react'

function HeroBanner() {
  return (
    <div className='relative w-full'>
      <img src="\hero_image.jpg" className=' hero-section h-[550px] w-full flex justify-center' alt="" />
      <div className=' bg-amber-50 mx-45 px-5 absolute bottom-10 '>You are on amazon.com. You can also shop on Amazon India for millions of products with fast local delivery. Click here to go to amazon.in</div>
    </div>
  )
}

export default HeroBanner