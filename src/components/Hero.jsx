import React from 'react'
import assets, { company_logos } from '../assets/assets'

const Hero = () => {
  return (
    <div className='flex flex-col items-center gap-6 py-20 px-4 sm:px-12 lg:px-40 text-center w-full overflow-hidden text-gray-700'>
        <div className='inline-flex items-center gap-2 border border-gray-600 cursor-pointer hover:bg-gray-100 transition-all p-1.5 pr-4 rounded-full'>
            <img className='w-20' src={assets.group_profile} alt="" />
            <p className='font-medium'>Trusted by 30k+ people</p>
        </div>
        <h1 className='text-4xl sm:text-5xl md:text-6xl xl:text-[84px] font-semibold xl:leading-[95px] max-w-5xl'>
            Turning imagination into <span className='bg-linear-to-r from-[#4320fe] from-20% to-[#3c0ab0] to-80% bg-clip-text text-transparent'>digital</span> impact
        </h1>
        <p className='text-gray-600 text-lg max-w-xl leading-[20px]'>Creating meaningful connections and turning big ideas into interactive digital experiences</p>

        <div className='relative'>
            <img src={assets.hero_img} className='w-full max-w-6xl' alt="" />
            <img src={assets.bgImage1} className='absolute -top-40 -right-40 sm:-right-70 sm:-top-100 -z-1 ' alt="" />
        </div>

        <p className='pt-15 text-gray-500 text-sm'>Trusted by Leading Companies</p>
        <div className='flex items-center justify-center gap-[70px] mt-6 flex-wrap max-w-5xl text-gray-800 font-medium'>
            <img src={company_logos[3]} className='w-25 hover:cursor-pointer' alt="" />
            <img src={company_logos[5]} className='w-25 hover:cursor-pointer' alt="" />
            <img src={company_logos[2]} className='w-25 hover:cursor-pointer' alt="" />
            <img src={company_logos[0]} className='w-25 hover:cursor-pointer' alt="" />
            <img src={company_logos[4]} className='w-25 hover:cursor-pointer' alt="" />
            <img src={company_logos[1]} className='w-25 hover:cursor-pointer' alt="" />
        </div>
        
    </div>
  )
}

export default Hero