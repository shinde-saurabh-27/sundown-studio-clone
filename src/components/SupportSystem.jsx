import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import "../App.css"

const SupportSystem = () => {
  return (
    <div className='support-system h-[85vh] w-full overflow-hidden bg-[#EFEAE3]'>
      <div className="companies flex gap-2 h-[3vh] items-center ml-[7vw] mt-[10vh]">
        <div className="dot h-2 w-2 bg-red-500 rounded-full"></div>
        <h4 className='uppercase'>WHO WE WORK WITH</h4>
      </div>

      <Swiper
        slidesPerView="auto"
        spaceBetween={80}
        grabCursor={true}
        className="slider ml-[7vw] !my-[10vh]"
        style={{ width: '99vw' }}
      >
        <SwiperSlide style={{
          width: window.innerWidth >= 768 ? '25vw' : '100vw',
          paddingLeft: window.innerWidth >= 768 ? '7vw' : '0'
        }}>
          <div className="company border-l border-l-zinc-400 pl-[2vw] h-fit">
            <img src="https://assets-global.website-files.com/64d3dd9edfb41666c35b15d4/64d3dd9edfb41666c35b15ff_Nike.svg" alt="" />
            <p className='w-[90vw] md:w-[17vw] mt-[3vh] text-zinc-800'>Retained Production support across retail and events in NY, CHI, LA. Creative Design, Design Management, Production/Project Management, and execution of work from concept to installation across the Country.</p>
          </div>
        </SwiperSlide>
        <SwiperSlide style={{
          width: window.innerWidth >= 768 ? '18vw' : '100vw'
        }}>
          <div className="company border-l border-l-zinc-400 pl-[2vw] h-fit">
            <img src="https://assets-global.website-files.com/64d3dd9edfb41666c35b15d4/64d3dd9edfb41666c35b1600_Converse.svg" alt="" />
            <p className='w-[90vw] md:w-[17vw] mt-[3vh] text-zinc-800'>Creative Concepting, Design, Design Management, Project Management, and execution of work from concept to installation across the Country. Cross functional communication and management of third party partners.</p>
          </div>
        </SwiperSlide>
        <SwiperSlide style={{
          width: window.innerWidth >= 768 ? '18vw' : '100vw'
        }}>
          <div className="company border-l border-l-zinc-400 pl-[2vw] h-fit">
            <img src="https://assets-global.website-files.com/64d3dd9edfb41666c35b15d4/64d3dd9edfb41666c35b15fd_Arc%E2%80%99teryx.svg" alt="" />
            <p className='w-[90vw] md:w-[17vw] mt-[3vh] text-zinc-800'>Production and design along with install oversight and execution support for the SoHo store opening on Broadway St, New York. Also working on creative and production work for a new store opening in Glendale, California.</p>
          </div>
        </SwiperSlide>
        <SwiperSlide style={{
          width: window.innerWidth >= 768 ? '18vw' : '100vw'
        }}>
          <div className="company border-l border-l-zinc-400 pl-[2vw] h-fit">
            <img src="https://assets-global.website-files.com/64d3dd9edfb41666c35b15d4/64d3dd9edfb41666c35b15fe_Hunter.svg" alt="" />
            <p className='w-[90vw] md:w-[17vw] mt-[3vh] text-zinc-800'>Design and Production partner for Hunter Holiday 2022 Pop-in at Nordstrom 57th St, New York, including activations in Women’s, Men’s and Kid’s zones. Thirty-five (35) additional smaller take-downs in Nordstrom stores across the US. Concept design for Holiday boot customization events in stores across winter 2022.</p>
          </div>
        </SwiperSlide>
        <SwiperSlide style={{
          width: window.innerWidth >= 768 ? '18vw' : '100vw'
        }}>
          <div className="company border-l border-l-zinc-400 pl-[2vw] h-fit">
            <img src="https://assets-global.website-files.com/64d3dd9edfb41666c35b15d4/64d3dd9edfb41666c35b1601_MediaLink.svg" alt="" />
            <p className='w-[90vw] md:w-[17vw] mt-[3vh] text-zinc-800'>Creative, Design, and Production Partner for 2023 CES. Scope Included creation of Branding Identity, Assets, and Digital Content, Design, Production design, Production oversight and Installation of client activations for IBM, Delta, Instacart, and more.</p>
          </div>
        </SwiperSlide>
        <SwiperSlide style={{
          width: window.innerWidth >= 768 ? '18vw' : '100vw'
        }}>
          <div className="company border-l border-l-zinc-400 pl-[2vw] h-fit">
            <img src="https://assets-global.website-files.com/64d3dd9edfb41666c35b15d4/64d3dd9edfb41666c35b1602_AfterPay.svg" alt="" />
            <p className='w-[90vw] md:w-[17vw] mt-[3vh] text-zinc-800'>Creative, Design, and Production Partner for 2022 NY Fashion Week Pop-Up space. In Partnership with B-Reel scope including creation of Final Design, Design Assets, 3D Renders, Production design, Production/Partner oversight and creation of a two (2) story pop-up for Afterpay’s clients such as Crocs, JD Sports, Container Store, & Revolve.</p>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  )
}

export default SupportSystem