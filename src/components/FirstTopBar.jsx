import React from 'react';
import { Link } from 'react-router-dom'; 

function FirstTopBar() {
  return (
    <div>
      <div className='bg-[#222f3d] h-[39px] flex justify-evenly text-white items-center'> 
        <div>
          <p className='hover:border-2'>All</p>  
        </div>

        <div className='flex gap-4 w-[70%]'>
          <Link to={'/Deals'} className='hover:border-2'>TodayDeal</Link>
          <Link to={'/Deals'} className='hover:border-2'>Registry</Link>
          <Link to={'/Deals'} className='hover:border-2'>Prime Video</Link>
          <Link to={'/Deals'} className='hover:border-2'>Gift Card</Link>
          <Link to={'/Deals'} className='hover:border-2'>Customer Services</Link>
          <Link to={'/Deals'} className='hover:border-2'>Sell</Link>
        </div>

        <Link to={'/Shopdeals'} className='hover:border-2'>Shop deals in Electronics</Link>
      </div>
    </div>
  );
}

export default FirstTopBar;
