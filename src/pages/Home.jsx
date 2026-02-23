
import React from 'react'
import Video from '../components/home/Video'
import HomeHeroText from '../components/home/HomeHeroText'
import HomeBottonText from '../components/home/HomeBottonText'

const Home = () => {
  return (
  
    <div className='text-white'>
      <div className='h-screen w-screen fixed top-0 left-0 z-0'>
          <Video />
      </div>
     <div className='h-screen w-screen relative flex flex-col justify-between'>
      
      <HomeHeroText />
      <HomeBottonText />
      

     </div>
    </div>
  )
}   

export default Home