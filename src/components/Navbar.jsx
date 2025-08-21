import React from 'react'
import assets from '../assets/assets'

const Navbar = () => {
  return (
    <div className='flex justify-around items-center p-5'>
        <img src={assets.logo} alt="" className='hover:cursor-pointer' />
        <ul className='flex gap-7 text-gray-600 text-lg'>
        <li className='hover:cursor-pointer hover:text-xl transition-all'>Home</li>
        <li className='hover:cursor-pointer hover:text-xl transition-all'>Services</li>
        <li className='hover:cursor-pointer hover:text-xl transition-all'>Our work</li>
        <li className='hover:cursor-pointer hover:text-xl transition-all'>Testimonial</li>
      </ul>
      <button className='text-white bg-indigo-600 px-4 py-2.5 rounded-full flex items-center gap-2 cursor-pointer hover:bg-indigo-700 transition-colors duration-300 '>
        Connect
        <img src={assets.arrow_icon} alt="" />
      </button>
    </div>
  )
}

export default Navbar