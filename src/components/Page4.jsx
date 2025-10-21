import React, { use } from 'react'
import { useState } from 'react'
import "../App.css"

const Page4 = () => {

    let c = ["Our team works with our clients to refine an idea and concept into an executable design. We create a final design that encompasses the brand narrative to bring stories to life and provide end-to-end design solutions from concept, design, and architectural drawings to 3D renderings.", "Once we have a design, our production team takes the lead in bringing it to life. We manage all stages of the project, from build specifications and technical drawings to site surveys, vendor management, and 2D & 3D production. We have an extensive network of partners to meet each unique design and project need.", "We’re with you every step of the way, from the project initiation to launch day. Our production and design teams are onsite to direct and guide the process down to the last point of completion, ensuring success across the built space and experience."]

    let images = ["https://sundown-ivory.vercel.app/page4-1.webp", "https://sundown-ivory.vercel.app/page4-2.webp", "https://sundown-ivory.vercel.app/page4-3.webp"]

    const [isClicked, setIsClicked] = useState(0)
    const [content, setContent] = useState(c[0])
    const [image, setImage] = useState(images[0]);

    const handleClick = (n) => {
        setIsClicked(n);
        setContent(c[n]);
        setImage(images[n]);
    }

  return (
    <div className='page-4 min-h-screen w-full py-[9vh] px-[2vw] box-border bg-[#EFEAE3]'>
      <div className='flex flex-col md:flex-row text-[#EFEAE3] justify-between items-center bg-black h-[108vh] w-full rounded-3xl box-border overflow-hidden'>
        <div className='w-full md:w-[35vw] pr-[8vw] md:pr-0 pl-[8vw] pt-[5vh] md:pt-0 flex flex-col gap-[2vh]'>
            <div className='border-l border-l-[#504A45]'>
                <h1 onClick={() => {handleClick(0)}} className={`font-bold text-[11vw] md:text-[4.5vw] leading-[11.2vw] md:leading-[5vw] cursor-pointer ${(isClicked == 0) ? "ml-0" : "ml-[2vw] text-[#504A45]"}`}>Design</h1>
                <h1 onClick={() => {handleClick(1)}} className={`font-bold text-[11vw] md:text-[4.5vw] leading-[11.2vw] md:leading-[5vw] cursor-pointer ${(isClicked == 1) ? "ml-0" : "ml-[2vw] text-[#504A45]"}`}>Project</h1>
                <h1 onClick={() => {handleClick(2)}} className={`font-bold text-[11vw] md:text-[4.5vw] leading-[11.2vw] md:leading-[5vw] cursor-pointer ${(isClicked == 2) ? "ml-0" : "ml-[2vw] text-[#504A45]"}`}>Execution</h1>
            </div>
            <p className='leading-[3vh]'>{content}</p>
        </div>
        <img className='h-1/2 md:h-full w-full md:w-[53%] rounded-3xl' src={image} alt="" />
      </div>
    </div>
  )
}

export default Page4
