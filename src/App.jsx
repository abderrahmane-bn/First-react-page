import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Help from './components/Help'
import Work from './components/Work'
import Team from './components/Team'
import Formula from './components/Formula'

export const App = () => {
  return (
    <div className=''>
      <Navbar />
      <Hero />
      <Help />
      <Team />
      <Formula />
    </div>
  )
}
export default App