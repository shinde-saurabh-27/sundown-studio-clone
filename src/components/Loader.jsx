import React from 'react'
import { useRef } from 'react'

const Loader = () => {
    const divRef = useRef()

    setTimeout(() => {
        divRef.current.style.top = "-100%";
    }, 3000);

  return (
    <div ref={divRef} className='loader h-screen w-full bg-black fixed z-[99] top-0 flex justify-center items-center transition-all duration-800 ease-linear'>
      <h1 className='text-[10vw] md:text-[7vw] bg-linear-to-r from-red-500 to-orange-400 text-transparent bg-clip-text absolute opacity-0 animate-[load_1s_ease-in-out]'>Environment</h1>
      <h1 className='text-[10vw] md:text-[7vw] bg-linear-to-r from-red-500 to-orange-400 text-transparent bg-clip-text absolute opacity-0 animate-[load_1s_1s_ease-in-out]'>Experiences</h1>
      <h1 className='text-[10vw] md:text-[7vw] bg-linear-to-r from-red-500 to-orange-400 text-transparent bg-clip-text absolute opacity-0 animate-[load_1s_2s_ease-in-out]'>Content</h1>
    </div>
  )
}

export default Loader
 