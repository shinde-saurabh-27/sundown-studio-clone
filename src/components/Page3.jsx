import React from 'react'
import "../App.css"

const Page3 = () => {
  return (
    <div className='page-3 h-auto md:min-h-screen w-full box-border'>
      <div className="container flex flex-col md:flex-row justify-between box-border px-[6vw] pt-[10vh]">
        <div className=" relative part-1">
            <h1 className='text-[7vw] md:text-[4vw] w-[60vw] leading-[7vw] md:leading-[4vw] relative z-10'>We are a group of design- <br />driven, goal-focused creators, <br />producers, and designers who <br />believe that the details make <br />all the difference.</h1>
            <div className="circle blur-[20px] absolute bottom-0 md:bottom-[-10vh] right-[10vw] h-[50vw] md:w-[30vw] w-[50vw] md:h-[30vw] rounded-full bg-orange-500">
                <div className="circle-1 h-full w-full absolute top-0 left-0 rounded-full blur-[20px] bg-orange-500 animate-skew"></div>
                <div className="circle-2 h-full w-full absolute top-0 left-0 rounded-full bg-linear-to-r from-[#FE330A] to-[#eb3018] blur-[20px] animate-move-circle"></div>
            </div>
        </div>
        <div className="part-2 flex flex-col items-center gap-[3vh] md:gap-[8vh] pt-[4vh] md:pt-[18vh]">
            <img className='w-full md:w-[20vw] rounded-2xl' src="https://assets-global.website-files.com/64d3dd9edfb41666c35b15b7/64d3dd9edfb41666c35b15d1_Holding_thumb-p-500.jpg" alt="img" />
            <p className='w-full md:w-[20vw] leading-[5vw] md:leading-[1.2vw] text-left'>We love to create, we love to solve, we love to collaborate, and we love to turn amazing ideas into reality. We’re here to partner with you through every step of the process and know that relationships are the most important things we build.</p>
        </div>
      </div>
      <div className="projects flex gap-2 h-[3vh] items-center ml-[2vw] mt-[10vh]">
        <div className="dot h-2 w-2 bg-red-500 rounded-full"></div>
        <h4 className='uppercase'>featured projects</h4>
      </div>
    </div>
  )
}

export default Page3
