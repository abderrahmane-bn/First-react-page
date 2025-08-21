import React from 'react'
import { teamData } from '../assets/assets';
import TeamCard from './TeamCard';
 
const Team = () => {
  return (
    <div className='flex flex-col items-center p-10 relative'>
        <h1 className='text-4xl text-gray-800 font-semibold mb-2'>Meet the team</h1>
        <p className='text-gray-400 w-120 text-center text-wrap '>A passionate team  of digital experts dedicated to your brand's success</p>
        
        <div className='grid grid-cols-3 md:grid-cols-2 lg:grid-cols-4 gap-9 space-x-5 mt-10'>
            {teamData.map((team) => (
                <TeamCard key={team.name} team={team} />
            ))}
        </div>
    </div>
  )
}

export default Team;