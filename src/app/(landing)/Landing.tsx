"use client"
import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ProblemSection from './components/ProblemSection'
import SolutionSection from './components/SolutionSection'
import StatsSection from './components/Stats-section'
import TrustSection from './components/TrustSection'
import Footer from './components/FooterSection'
import {motion} from 'motion/react'
import Spotlight from '@/components/common/Spotlight'
const Landing = () => {
  return (
    <div>
        <motion.div
          initial = {{
            opacity : 0,
          }}
          animate = {{
            opacity : 1,
          }}
          transition={{
            duration : 1
          }}
        >
          <Spotlight></Spotlight>
          {/* <Spotlight></Spotlight> */}


        </motion.div>
          <main className=' '>
          <Navbar></Navbar>
          <Hero></Hero>
          <ProblemSection></ProblemSection>
          <SolutionSection></SolutionSection>
          <StatsSection></StatsSection>
          <TrustSection></TrustSection>
        </main>
      {/* </Container> */}
        <Footer></Footer>
    </div>
  )
}
export default Landing