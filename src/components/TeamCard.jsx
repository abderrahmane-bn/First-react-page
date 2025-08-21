import React from 'react'

const TeamCard = ({team}) => {
  return (
    <div className='flex p-4 bg-indigo-100 rounded-lg  items-center gap-2 hover:cursor-pointer border border-indigo-100 hover:bg-indigo-200 transition-all duration-300'>
        <img src={team.image} className='w-10 rounded-full' alt="" />
        <div>
          <h3 className='text-md font-semibold text-gray-800'>{team.name}</h3>
          <p className='text-sm text-gray-600'>{team.title}</p>
        </div>
    </div>
  )
}

export default TeamCard;