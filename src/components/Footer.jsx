import React from 'react'
import "/src/App.css"

const Footer = () => {
  return (
    <div className='footer h-screen w-full bg-black text-[#EFEAE3] fixed z-[-10] bottom-0 overflow-hidden'>
      <div className='flex flex-col md:flex-row justify-between gap-[10vh] px-[6vw] py-[15vh] relative z-10'>
        <div className='w-full md:w-auto flex flex-row md:flex-col gap-[4vw] md:gap-0 justify-between md:justify-normal'>
            <h3 className='font-extrabold text-[7vw] md:text-[2vw] leading-[7vw] md:leading-[2.5vw]'>Work</h3>
            <h3 className='font-extrabold text-[7vw] md:text-[2vw] leading-[7vw] md:leading-[2.5vw]'>Studio</h3>
            <h3 className='font-extrabold text-[7vw] md:text-[2vw] leading-[7vw] md:leading-[2.5vw]'>Contact</h3>
        </div>
        <div>
            <p className='text-[4.5vw] md:text-[1.2vw] text-left mb-[1vh]'>Get industry insights and creative <br />inspiration straight to your inbox.</p>
            <input className='bg-transparent border-b border-b-zinc-400 py-[1vh] w-[80vw] md:w-[22vw] focus:border-b focus:bg-transparent focus:ring-0 outline-none autofill:bg-transparent' placeholder='Email Address' type="email" name="email" id="email" />
        </div>
      </div>
      <div className="sundown w-full h-[35vh] md:h-[48vh] flex justify-center items-end relative z-10"><h1 className='font-extrabold text-[24vw] leading-[20vw] border-b border-b-zinc-400 pb-1 mb-1'>Sundown</h1></div>
      <div className="line"></div>
      <div className="footer-text flex flex-wrap text-[3vw] md:text-[1vw] justify-between px-[1vw] pt-[2vh] relative z-10">
        <span>Copyright &copy; Sundown Studio</span>
        <span>Brooklin,NY</span>
        <span>Instagram</span>
        <span>LinkedIn</span>
      </div>
      <div className="gooey absolute w-[140vw] md:w-[80vw] h-[60vh] md:h-[40vw] bg-linear-to-r from-[#FE330A] to-[#FE3116] top-[-20%] md:top-[-45%] left-[-13%] rotate-[-10deg] blur-[40px] animate-rotate"></div>
      <div className="gooey absolute w-[140vw] md:w-[90vw] h-[60vh] md:h-[40vw] bg-linear-to-r from-[#FE330A] to-[#FE3116] top-[-20%] md:top-[-30%] right-[-30%] rotate-[30deg] blur-[40px] animate-rotate2"></div>
    </div>
  )
}

export default Footer
