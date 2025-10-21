import React, { useEffect, useRef } from 'react'
import "../src/App.css"
import LandingPage from './components/LandingPage'
import Marque from './components/Marque'
import Page3 from './components/Page3'
import Projects from './components/Projects'
import Page4 from './components/Page4'
import SupportSystem from './components/SupportSystem'
import Footer from './components/Footer'
import Loader from './components/Loader'

const App = () => {

  return (
    <div className="wrapper relative">
      <div className='main bg-[#EFEAE3]'>
        <LandingPage/>
        <Marque/>
        <Page3/>
        <Projects/>
        <Page4/>
        <SupportSystem/>
      </div>
      <div className='h-screen w-full bg-transparent'></div>
      <Footer/>
      <Loader/>
    </div>
  )
}

export default App