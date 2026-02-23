import React from 'react'
import Video from './Video'

export default function HomeHeroText() {
    return (
        <div className='font-[font1] pt-5 text-center'>
            <div className='text-[9.5vw] justify-center flex items-center uppercase leading-[8vw]'>L'étincelle</div>
            <div className='text-[9.5vw] justify-center flex items-start uppercase leading-[8vw]'>
                qui
                <div className='h-[7vm] w-[16vw] rounded-full overflow-hidden -mt-5'>
                    <Video />
                </div>
                génère
            </div>
            <div className='text-[9.5vw] justify-center flex items-center uppercase leading-[8vw]'>la créativité</div>
        </div>
    )
}
