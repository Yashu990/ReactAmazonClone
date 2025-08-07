import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <div className='bg-[#0f1111] text-white h-[60px] flex justify-evenly items-center'>
        <div className='hover:border-2'>
            <img src="\amazon_logo.png" className='h-18 w-20  hover:border-amber-300' alt="" />
        </div>
        <div className='hover:border-2'>
            <p>Deliver To</p>
            <div>
                <i></i>
                <p>India</p>
            </div>
        </div>
        <div className='flex items-center hover:border-2'>
            <select className='bg-amber-50 h-10 text-black'>
                <option>All</option>
            </select>
               <input type="text" className="border-none focus:outline-none p-2 w-[750px] h-[40px] bg-amber-50 text-black" placeholder="Search " />
            <div className='bg-amber-300 h-10 w-10 items-center justify-center '>
               <img src="\search-01-Stroke-Rounded.png" className='mt-2'  alt="" /> 
            </div>
        </div>
         <Link to={'/SignIn'} className='hover:border-2'>
            <span>Hello , Sign in</span>
            <p>Account & Lists</p>
        </Link>
        <Link to={'/return/'} className='hover:border-2'>
            Return&Oders
        </Link>
         <Link to={'/cart'} className='flex gap-2 hover:border-2'>
            <img src="\shopping-cart-01-Stroke-Rounded.png" className='h-10 w-10' alt="" />
            <p>Cart</p>
         </Link>
    </div>
  )
}

export default Navbar