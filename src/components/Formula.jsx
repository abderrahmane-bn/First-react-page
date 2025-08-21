import React from 'react'
import { User, Mail, ArrowRight } from 'lucide-react'

const Formula = () => {   
  return (     
    <div className='flex flex-col items-center p-8 gap-6 max-w-4xl mx-auto'>         
      <h1 className='text-4xl text-gray-800 font-semibold mb-2'>Reach out to us</h1>         
      <p className='text-gray-500 text-center max-w-md mb-8'>
        Ready to grow your brand? Let's connect and build something exceptional together.
      </p>         
      
      <div className='w-full max-w-2xl space-y-6'>
        <div className='flex gap-6'>             
          <div className='flex flex-col flex-1'>                 
            <label className='text-sm font-medium text-gray-700 mb-2'>Your name</label>                 
            <div className='relative'>
              <User className='w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2' />
              <input 
                type="text" 
                className='w-full border border-gray-300 rounded-lg pl-10 pr-4 py-3 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent' 
                placeholder='Enter your name'
              />
            </div>             
          </div>             
          
          <div className='flex flex-col flex-1'>                 
            <label className='text-sm font-medium text-gray-700 mb-2'>Email id</label>                 
            <div className='relative'>
              <Mail className='w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2' />
              <input 
                type="email" 
                className='w-full border border-gray-300 rounded-lg pl-10 pr-4 py-3 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent' 
                placeholder='Enter your email'
              />
            </div>             
          </div>         
        </div>         
        
        <div className='flex flex-col'>             
          <label className='text-sm font-medium text-gray-700 mb-2'>Message</label>             
          <textarea 
            rows="5"
            className='w-full border border-gray-300 rounded-lg px-4 py-3 text-gray-700 placeholder-gray-400 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent'
            placeholder='Enter your message'
          ></textarea>         
        </div>
        
        <div className='flex justify-start pt-4'>
          <button 
            type="submit"
            className='bg-indigo-600 hover:bg-indigo-700 text-white font-medium cursor-pointer px-8 py-3 rounded-full flex items-center gap-2 transition-colors duration-200'
          >
            Submit
            <ArrowRight className='w-4 h-4' />
          </button>
        </div>
      </div>     
    </div>   
  ) 
}  

export default Formula;