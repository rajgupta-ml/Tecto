import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Spotlight from '@/components/common.tsx/Spotlight'
import ProblemSection from './components/ProblemSection'
import SolutionSection from './components/SolutionSection'

const Landing = () => {
  return (
    <main>
        <Spotlight></Spotlight>
        <div className='flex flex-col gap-20'>
          <Hero></Hero>
          <ProblemSection></ProblemSection>
          <SolutionSection></SolutionSection>

        </div>
    </main>
  )
}

export default Landing