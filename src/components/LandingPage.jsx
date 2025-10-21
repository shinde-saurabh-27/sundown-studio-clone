import React from 'react'
import "../App.css"

const LandingPage = () => {
  return (
    <div className='page-1 px-6 md:px-8 py-9 box-border min-h-screen w-full overflow-x-hidden bg-[#EFEAE3]'>
      <nav className='flex justify-between items-center'>
        <img src="https://assets-global.website-files.com/64d3dd9edfb41666c35b15b7/64d3dd9edfb41666c35b15c2_Sundown%20logo.svg" alt="" />
        <div className="btns md:flex gap-4 hidden">
            <h4 className='border border-zinc-400 rounded-full px-4 py-2.5 font-bold relative overflow-hidden after:content-[""] after:absolute after:w-full after:h-full after:bg-black after:rounded-[50%] after:left-0 after:bottom-[-100%] hover:after:bottom-0 hover:after:rounded-none hover:text-white transition-all duration-400 after:transition-all after:ease-in-out after:duration-400 ease-in-out'><a className='relative z-10 font-["NeueHaasDisplay-Mediu"]' href="#">Work</a></h4>
            <h4 className='border border-zinc-400 rounded-full px-4 py-2.5 font-bold relative overflow-hidden after:content-[""] after:absolute after:w-full after:h-full after:bg-black after:rounded-[50%] after:left-0 after:bottom-[-100%] hover:after:bottom-0 hover:after:rounded-none hover:text-white transition-all duration-400 after:transition-all after:ease-in-out after:duration-400 ease-in-out'><a className='relative z-10 font-["NeueHaasDisplay-Mediu"]' href="#">Studio</a></h4>
            <h4 className='border border-zinc-400 rounded-full px-4 py-2.5 font-bold relative overflow-hidden after:content-[""] after:absolute after:w-full after:h-full after:bg-black after:rounded-[50%] after:left-0 after:bottom-[-100%] hover:after:bottom-0 hover:after:rounded-none hover:text-white transition-all duration-400 after:transition-all after:ease-in-out after:duration-400 ease-in-out'><a className='relative z-10 font-["NeueHaasDisplay-Mediu"]' href="#">Contact</a></h4>
        </div>
        <div className="btn block md:hidden">
          <h4 className='border border-zinc-400 rounded-full px-4 py-2.5 font-bold relative overflow-hidden after:content-[""] after:absolute after:w-full after:h-full after:bg-black after:rounded-[50%] after:left-0 after:bottom-[-100%] hover:after:bottom-0 hover:after:rounded-none hover:text-white transition-all duration-400 after:transition-all after:ease-in-out after:duration-400 ease-in-out'><a className='relative z-10 font-["NeueHaasDisplay-Mediu"]' href="#">Menu</a></h4>
        </div>
      </nav>
      <div className="content box-border h-[50vh] md:h-[68vh] flex flex-col md:flex-row justify-between items-center md:items-end w-full px-3 mt-[7vh]">
        <h3 className='text-[5vw] md:text-[2vw] leading-[5.3vw] md:leading-[2.4vw]'>
            Sundown is a multi-disciplinary <br />studio focused on creating <br />unique, end-to-end experiences <br />and environments.
        </h3>
        <h1 className='font-extrabold text-[20vw] md:text-[10.2vw] text-right leading-[18vw] md:leading-[8vw] tracking-tight'>SPACES <br />THAT <br />INSPIRE</h1>
      </div>
      <div className="line h-[1px] mx-auto bg-zinc-300 w-[96vw] mt-[4vh] md:mt-[8vh]"></div>

      <div className="hero absolute top-[67vh] md:top-[84vh] right-0 rounded-tl-[50%] rounded-bl-[50%] blur-[20px] h-[30vh] md:h-[80vh] w-[80vw] md:w-[55vw] bg-linear-to-r from-[#FE330A] to-[#FE3116] animate-rounded">
        <div className="hero-2 blur-[20px] absolute bg-linear-to-r from-[#FE330A] to-[#FE3116] w-[40vw] h-[40vw] rounded-full left-[-4vw] top-1/6 animate-anim"></div>
      </div>

      <video autoPlay loop muted className='relative z-10 w-full rounded-4xl mt-[4vh] md:mt-[8vh] mx-auto' src="https://sundown-ivory.vercel.app/video.mp4"></video>
    </div>
  )
}

export default LandingPage
