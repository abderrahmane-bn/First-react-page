import React from 'react'
import ProjectCard from './ProjectCard';
import {projectsData} from './Work';


const Work = () => {
  return (
    <div className='flex flex-col items-center mt-5 p-10'>
        <h1 className='text-4xl font-[600] text-gray-800 '>Our latest work</h1>
        <p className='text-gray-500 max-w-xl text-center pt-5'>
            Browse our portfolio of innovative digital projects that showcase creativity, performance, and results.
        </p>


        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 mt-10'>
            {projectsData.map((project) => (
                <ProjectCard key={project.id} project={project} />
            ))}
        </div>
    </div>
  )
}

export default Work;