import React from 'react'
import { Link } from 'react-router-dom'

export default function HomeBottonText() {
  return (
    <div className='font-[font2] flex items-center justify-center gap-2'>
        <p className='absolute lg:w-[17vw] w-64 lg:right-20 right-0 bottom-28  lg:bottom-30 font-[font1] lg:text-10 text-xs lg:leading-relaxed leading-tight'>
            K72 est une agence qui pense chaque action pour nourrir la marque. Demain, dans 5 mois et dans 5 ans. On cherche la friction qui crée l’étincelle pour générer de l’émotion. Pour assurer une relation honnête, on est sans filtre, on dit ce qui doit être dit, on fait ce qui doit être fait.</p>
        <div className='border-3 hover:border-[#D3FD50] hover:text-[#D3FD50] flex items-center px-3 border-white rounded-full uppercase'>
            <Link className='text-[6vw] leading-[6vw]' to='/project'>Project</Link>
        </div>

        <div className='border-3 hover:border-[#D3FD50] hover:text-[#D3FD50] flex items-center px-3 border-white rounded-full uppercase'>
            <Link className='text-[6vw] leading-[6vw]' to='/agence'>Agence</Link>
        </div>

      
    </div>
  )
}
