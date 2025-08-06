import React from 'react'
import "../../app.css"
import Navbar from './Navbar';
const Header = () => {
  return (
   <div>
     <div className='bg-black'>
        <div className=' text-red-600 container mx-auto p-[10px] gap-2 flex items-center justify-center'>
            <p className='text-white'>Sign up and get 20% off to your first order.</p>
            <a className='text-white underline' href="#">Sign Up</a>
        </div>
    </div>
    <Navbar className="container mx-auto"/>
   </div>
  )
}

export default Header;