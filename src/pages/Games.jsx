import React from 'react'
import Navbar from '../components/Navbar'

function Games() {
    return (
        <div>
            <Navbar />
            <div className='box '>
                <p className='px-2 text-2xl font-bold mb-2'>Get your game on</p>
                <img src="src\assets\images\photo1.jpg" className=' box-img px-3 ' alt="" />

            </div>

        </div>
    )
}

export default Games