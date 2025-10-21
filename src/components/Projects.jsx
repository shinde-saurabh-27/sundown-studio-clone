import React from 'react'
import "../App.css"
import { useState, useRef, useEffect } from 'react'

const Projects = () => {
    const [isHovering, setHover] = useState(false)
    const [backImg, setImg] = useState()
    const pimg = useRef()
    const floatingDivRef = useRef()

    useEffect(() => {
        const floatingDiv = floatingDivRef.current;
        if (!floatingDiv) return;

        const preventScroll = (e) => e.preventDefault();

        if (isHovering) {
            floatingDiv.addEventListener('wheel', preventScroll, { passive: false });
        } else {
            floatingDiv.removeEventListener('wheel', preventScroll);
        }

        // Cleanup
        return () => {
            floatingDiv.removeEventListener('wheel', preventScroll);
        };
    }, [isHovering]);

    const handleOnHover = (imgUrl) => {
        setHover(true);
        setImg(imgUrl);
    }
  return (
    <div className='w-full min-h-screen relative'>

      <img className='w-full h-[27vh] mt-[3vh] block md:hidden object-cover object-center' src="https://assets-global.website-files.com/64d3dd9edfb41666c35b15d4/64d3dd9edfb41666c35b169f_Copy%2520of%2520211023_NikeCHI_PlayNewKids_Beauty-03-p-1600.webp" alt="" />      
      <div onMouseEnter={()=> {handleOnHover("https://assets-global.website-files.com/64d3dd9edfb41666c35b15d4/64d3dd9edfb41666c35b169f_Copy%2520of%2520211023_NikeCHI_PlayNewKids_Beauty-03-p-1600.webp")}} onMouseLeave={()=>{setHover(false)}} className="project flex flex-col md:flex-row md:justify-between items-start md:items-center px-[2vw] relative w-full md:h-[17vh] overflow-hidden after:contest-[''] after:absolute after:h-full after:w-full after:bg-[#FF9831] after:left-0 after:top-[-100%] hover:after:top-0 after:transition-all after:ease-in-out after:duration-250 md:border-b md:border-b-zinc-400">
        <h1 className='text-[8vw] md:text-[3vw] relative z-10'>Play New Kidvision</h1>
        <div className="information relative z-10">
            <h4 className='brand uppercase text-left md:text-right'>NIKE</h4>
            <h4 className="value text-zinc-400">Environment</h4>
        </div>
      </div>

      <img className='w-full h-[27vh] mt-[3vh] block md:hidden object-cover object-center' src="https://assets-global.website-files.com/64d3dd9edfb41666c35b15d4/64d3dd9edfb41666c35b163b_Copy-of-IMG_1180.webp" alt="" />
      <div onMouseEnter={()=> {handleOnHover("https://assets-global.website-files.com/64d3dd9edfb41666c35b15d4/64d3dd9edfb41666c35b163b_Copy-of-IMG_1180.webp")}} onMouseLeave={()=>{setHover(false)}} className="project flex flex-col md:flex-row md:justify-between items-start md:items-center px-[2vw] relative w-full md:h-[17vh] overflow-hidden after:contest-[''] after:absolute after:h-full after:w-full after:bg-[#FF9831] after:left-0 after:top-[-100%] hover:after:top-0 after:transition-all after:ease-in-out after:duration-250 md:border-b md:border-b-zinc-400">
        <h1 className='text-[8vw] md:text-[3vw] relative z-10'>SOHO NYC</h1>
        <div className="information relative z-10">
            <h4 className='brand uppercase text-left md:text-right'>ARC'TERYX</h4>
            <h4 className="value text-zinc-400">Environment</h4>
        </div>
      </div>

      <img className='w-full h-[27vh] mt-[3vh] block md:hidden object-cover object-center' src="https://assets-global.website-files.com/64d3dd9edfb41666c35b15d4/64d3dd9edfb41666c35b1733_Nike_HOI_50th_SU22_FL1_5388.webp" alt="" />
      <div onMouseEnter={()=> {handleOnHover("https://assets-global.website-files.com/64d3dd9edfb41666c35b15d4/64d3dd9edfb41666c35b1733_Nike_HOI_50th_SU22_FL1_5388.webp")}} onMouseLeave={()=>{setHover(false)}} className="project flex flex-col md:flex-row md:justify-between items-start md:items-center px-[2vw] relative w-full md:h-[17vh] overflow-hidden after:contest-[''] after:absolute after:h-full after:w-full after:bg-[#FF9831] after:left-0 after:top-[-100%] hover:after:top-0 after:transition-all after:ease-in-out after:duration-250 md:border-b md:border-b-zinc-400">
        <h1 className='text-[8vw] md:text-[3vw] relative z-10'>Makers Studio HOI</h1>
        <div className="information relative z-10">
            <h4 className='brand uppercase text-left md:text-right'>NIKE</h4>
            <h4 className="value text-zinc-400">Experiencal</h4>
        </div>
      </div>

      <img className='w-full h-[27vh] mt-[3vh] block md:hidden object-cover object-center' src="https://assets-global.website-files.com/64d3dd9edfb41666c35b15d4/64d3dd9edfb41666c35b1643_Copy%2520of%2520DSC04080-p-1600.webp" alt="" />
      <div onMouseEnter={()=> {handleOnHover("https://assets-global.website-files.com/64d3dd9edfb41666c35b15d4/64d3dd9edfb41666c35b1643_Copy%2520of%2520DSC04080-p-1600.webp")}} onMouseLeave={()=>{setHover(false)}} className="project flex flex-col md:flex-row md:justify-between items-start md:items-center px-[2vw] relative w-full md:h-[17vh] overflow-hidden after:contest-[''] after:absolute after:h-full after:w-full after:bg-[#FF9831] after:left-0 after:top-[-100%] hover:after:top-0 after:transition-all after:ease-in-out after:duration-250 md:border-b md:border-b-zinc-400">
        <h1 className='text-[8vw] md:text-[3vw] relative z-10'>SOHO 2023</h1>
        <div className="information relative z-10">
            <h4 className='brand uppercase text-left md:text-right'>CONVERSE</h4>
            <h4 className="value text-zinc-400">Environment</h4>
        </div>
      </div>

      <img className='w-full h-[27vh] mt-[3vh] block md:hidden object-cover object-center' src="https://assets-global.website-files.com/64d3dd9edfb41666c35b15d4/64d3dd9edfb41666c35b1712_AM704009-p-1600.webp" alt="" />
      <div onMouseEnter={()=> {handleOnHover("https://assets-global.website-files.com/64d3dd9edfb41666c35b15d4/64d3dd9edfb41666c35b1712_AM704009-p-1600.webp")}} onMouseLeave={()=>{setHover(false)}} className="project flex flex-col md:flex-row md:justify-between items-start md:items-center px-[2vw] relative w-full md:h-[17vh] overflow-hidden after:contest-[''] after:absolute after:h-full after:w-full after:bg-[#FF9831] after:left-0 after:top-[-100%] hover:after:top-0 after:transition-all after:ease-in-out after:duration-250 md:border-b md:border-b-zinc-400">
        <h1 className='text-[8vw] md:text-[3vw] relative z-10'>NYFW Popup</h1>
        <div className="information relative z-10">
            <h4 className='brand uppercase text-left md:text-right'>AFTERPAY</h4>
            <h4 className="value text-zinc-400">Experiencal</h4>
        </div>
      </div>

      <img className='w-full h-[27vh] mt-[3vh] block md:hidden object-cover object-center' src="https://assets-global.website-files.com/64d3dd9edfb41666c35b15d4/64d3dd9edfb41666c35b16c5_Copy%20of%20Nike_Soho_AMD21_0781_LORES.webp" alt="" />
      <div onMouseEnter={()=> {handleOnHover("https://assets-global.website-files.com/64d3dd9edfb41666c35b15d4/64d3dd9edfb41666c35b16c5_Copy%20of%20Nike_Soho_AMD21_0781_LORES.webp")}} onMouseLeave={()=>{setHover(false)}} className="project flex flex-col md:flex-row md:justify-between items-start md:items-center px-[2vw] relative w-full md:h-[17vh] overflow-hidden after:contest-[''] after:absolute after:h-full after:w-full after:bg-[#FF9831] after:left-0 after:top-[-100%] hover:after:top-0 after:transition-all after:ease-in-out after:duration-250 md:border-b md:border-b-zinc-400">
        <h1 className='text-[8vw] md:text-[3vw] relative z-10'>Air Force 1 2021</h1>
        <div className="information relative z-10">
            <h4 className='brand uppercase text-left md:text-right'>NIKE</h4>
            <h4 className="value text-zinc-400">Environment</h4>
        </div>
      </div>

      <img className='w-full h-[27vh] mt-[3vh] block md:hidden object-cover object-center' src="https://assets-global.website-files.com/64d3dd9edfb41666c35b15d4/64d3dd9edfb41666c35b16f4_Copy%20of%20Nike_Soho_50th_SU22_FL1_6176.webp" alt="" />
      <div onMouseEnter={()=> {handleOnHover("https://assets-global.website-files.com/64d3dd9edfb41666c35b15d4/64d3dd9edfb41666c35b16f4_Copy%20of%20Nike_Soho_50th_SU22_FL1_6176.webp")}} onMouseLeave={()=>{setHover(false)}} className="project flex flex-col md:flex-row md:justify-between items-start md:items-center px-[2vw] relative w-full md:h-[17vh] overflow-hidden after:contest-[''] after:absolute after:h-full after:w-full after:bg-[#FF9831] after:left-0 after:top-[-100%] hover:after:top-0 after:transition-all after:ease-in-out after:duration-250 md:border-b md:border-b-zinc-400">
        <h1 className='text-[8vw] md:text-[3vw] relative z-10'>50th Anniversary</h1>
        <div className="information relative z-10">
            <h4 className='brand uppercase text-left md:text-right'>NIKE</h4>
            <h4 className="value text-zinc-400">Environment</h4>
        </div>
      </div>

      <h4 className='relative overflow-hidden border w-[50vw] md:w-[9vw] text-[5vw] md:text-[1.1vw] border-zinc-400 rounded-full pl-[9vw] md:pl-4 md:px-4 py-3 mx-auto md:mx-[3vw] my-[4vh] md:my-[9vh] after:content-[""] after:absolute after:w-full after:h-full after:bg-black after:rounded-[50%] after:left-0 after:bottom-[-100%] hover:after:bottom-0 hover:after:rounded-none hover:text-white transition-all duration-400 after:transition-all after:ease-in-out after:duration-400 ease-in-out'><a className='relative z-10' href="#">All Projects -&gt;</a></h4>

      <div onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} ref={floatingDivRef} className={`floating-div overflow-hidden rounded-2xl fixed top-1/2 -translate-y-1/2 right-1/4 w-[25vw] h-[29vw] ${isHovering ? "md:block" : "hidden"}`}>
        <img ref={pimg} src={backImg} alt="img" className='h-full w-full object-cover object-center'/>
      </div>
    </div>
  )
}

export default Projects
