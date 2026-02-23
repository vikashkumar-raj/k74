import React, { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useLocation } from 'react-router-dom'

const Stair = (props) => {
  const currentPath = useLocation().pathname
  const stairParentRef = useRef(null)
  const pageRef = useRef(null)
  const [showPage, setShowPage] = useState(false) // Track animation complete

  useGSAP(() => {
    const tl = gsap.timeline({
      onComplete: () => setShowPage(true) // Show page after animation
    })
    tl.to(stairParentRef.current, {
      display: 'block'
    })
    tl.from('.stair', {
      height: 0,
      duration: 2,
      stagger: { amount: -0.25 }
    })
    tl.to('.stair', {
      y: '100%',
      stagger: { amount: -0.25 }
    })
    tl.to(stairParentRef.current, {
      display: 'none'
    })
    tl.to('.stair', {
      y: '0%'
    })
    gsap.from(pageRef.current, {
      opacity: 0,
      delay: 1.3,
      scale: 0.95
    })
  }, [currentPath])

  return (
    <div>
      <div ref={stairParentRef} className='h-screen w-full flex fixed z-20 top-0'>
        <div className='h-full w-full flex'>
          <div className='stair h-full w-1/5 bg-black'></div>
          <div className='stair h-full w-1/5 bg-black'></div>
          <div className='stair h-full w-1/5 bg-black'></div>
          <div className='stair h-full w-1/5 bg-black'></div>
          <div className='stair h-full w-1/5 bg-black'></div>
        </div>
      </div>
      {/* Home page ya children tabhi dikhe jab animation complete ho */}
      {showPage && (
        <div ref={pageRef} className=''>
          {props.children}
        </div>
      )}
    </div>
  )
}

export default Stair