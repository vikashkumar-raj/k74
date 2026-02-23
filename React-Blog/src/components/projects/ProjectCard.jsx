import React from 'react'

const ProjectCard = (props) =>{
  return (
     <div className='w-full h-[700px] mb-4 flex gap-4'>
          <div className='w-1/2 group h-fulltransition-all relative rounded-none hover:rounded-[50px] overflow-hidden'>
            <img className='h-full w-full object-cover' src={props.image1 } alt="" />
            <div className='opacity-0 transition-all group-hover:opacity-100 absolute top-0 flex items-center justify-center left-0 w-full h-full bg-black/10'>
              <h2 className='uppercase text-5xl font-[font1] border-2 rounded-full pt-2 px-4 text-white border-white'>Vior Le Projet</h2>
            </div>
          </div>
            <div className='w-1/2 group h-fulltransition-all relative rounded-none hover:rounded-[50px] overflow-hidden'>
              <img className='h-full w-full object-cover' src={props.image2} alt="" />
              <div className='opacity-0 transition-all group-hover:opacity-100 absolute top-0 flex items-center justify-center left-0 w-full h-full bg-black/10'>
                <h2 className='uppercase text-5xl font-[font1] border-2 rounded-full pt-2 px-4 text-white border-white'>Vior Le Projet</h2>
              </div>
            </div>
          
        </div>
  )
}

export default ProjectCard
