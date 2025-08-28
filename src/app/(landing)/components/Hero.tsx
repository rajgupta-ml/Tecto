"use client"
import { Play } from 'lucide-react'
import { motion } from 'motion/react'
import { useRouter } from 'next/navigation'
import React from 'react'
import { useFormModal } from '@/context/FormProvider'

const Hero = () => {

  const router = useRouter();
  const { openForm } = useFormModal();
 
  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className='text-center flex items-center justify-center flex-col lg:mt-30 gap-2 sm:mt-2 relative z-10'
    >
      <motion.h1
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
        className='text-2xl lg:text-6xl lg:tracking-[-2px] lg:w-1/2 lg:leading-[62px] md:text-3xl md:leading-[40px] md:w-[60%]'
      >
        Governance for Agentic AI Tools. Explore. Vet. Monitor.
      </motion.h1>
      <motion.p
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.4, ease: 'easeOut' }}
        className='lg:w-[55%] lg:tracking-[1px] lg:leading-6 text-secondary md:w-[80%] text-xs md:text-lg'
      >
        We help your company identify roles that can be filled by agentic AI  tools, onboard them quickly, monitor their performance and behavior, and ensure they stay compliant and aligned with policies. Tecto is building the HR system for managing your AI “employees”.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.6, ease: 'easeOut' }}
        className='flex gap-2 mt-2'
      >
        <button className='cta |  bg-primary  px-4 rounded-lg text-black text-md cursor-pointer shadow-[inset_0px_-4px_4px_rgba(0,0,0,0.25),0px_10px_10px_rgba(16,16,16,1)] p-2' onClick={openForm}>
          Get Started
        </button>
        <button 
        onClick={() => router.push("/vision")}
        className='cta |  flex gap-2 px-4 items-center justify-center bg-muted rounded-lg text-white text-md cursor-pointer  p-2'>
          <Play size={16}></Play>Why Tecto
        </button>
      </motion.div>
    </motion.div>
  )
}

export default Hero