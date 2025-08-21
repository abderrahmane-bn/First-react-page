import React from 'react'

const ProjectCard = ({project}) => {
  return (
    <div className=' p-5 flex flex-col gap-2'>
        <img src={project.image} className='max-w-100 ' alt="" />
        <h3 className='text-start font-[600] text-lg text-gray-700'>{project.title}</h3>
        <p className='text-sm mt-2 text-gray-500'>{project.description}</p>
    </div>
  )
}

export default ProjectCard