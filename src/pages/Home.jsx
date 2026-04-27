import React from 'react'
import Hero from '../Components/Hero'
import ModularVision from '../Components/ModularVision'
import CoreThesis from '../Components/CoreThesis'
import MainLanding from '../Components/MainLeading'

const Home = () => {
  return (
    <div>
        <Hero/>
        <ModularVision/>
        {/* <CoreThesis/> */}
        <MainLanding/>
    </div>
  )
}

export default Home