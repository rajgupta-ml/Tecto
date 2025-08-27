import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Spotlight from '@/components/common.tsx/Spotlight'
import ProblemSection from './components/ProblemSection'

const Landing = () => {
  return (
    <main>
        <Spotlight></Spotlight>
        <Hero></Hero>
        <ProblemSection></ProblemSection>
    </main>
  )
}

export default Landing