import Container from '@/components/common.tsx/container'
import { Clock, MessageCircleQuestion, Target } from 'lucide-react'
import React from 'react'
import { motion, AnimatePresence } from 'motion/react'

const cards = [
  {
    icon: <Clock size={24} className='md:hidden lg:block'/>,
    title: 'Stuck in Approval Limbo',
    description:
      'Vendor risk, infosec, GRC, and legal reviews drag on for months—by the time tools are approved, they’re often outdated',
  },
  {
    icon: <MessageCircleQuestion size={24} className='md:hidden lg:block'/>,
    title: 'AI That Won’t Sit Still',
    description:
      'Unlike static SaaS, agentic AI evolves daily—new models, shifting behaviors, even drifting toward shortcuts. Hard to govern, harder to trust.',
  },
  {
    icon: <Target size={24} className='md:hidden lg:block'/>,
    title: 'Benchmarks Miss the Real Risks',
    description:
      'Traditional scores don’t reflect how AI behaves in the wild. Small errors snowball, and copilots can optimize for speed over compliance.',
  },
]

const ProblemSection = () => {
  return (
    <Container>
      <motion.div
        className="flex flex-col gap-10 mt-10 mb:mb-30 mb-10"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
        >
          <span className="text-text-muted">The Problem</span>
          <h1 className="lg:text-2xl lg:w-[20%] lg:tracking-[-1px] md:w-[40%] text-2xl">
            The Hidden Challenges of AI Adoption
          </h1>
          <p className="lg:mt-2 lg:tracking-[1px] font-light text-secondary lg:w-[38%] md:w-[80%] text-xs">
            AI tools promise massive efficiency gains, but bringing them into the enterprise isn’t as simple as flipping a switch. From slow approvals to shifting behaviors, here are the pitfalls most companies face.
          </p>
        </motion.div>

        <motion.div
          className="grid gap-4 md:grid-cols-3"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            show: {
              transition: {
                staggerChildren: 0.18,
              },
            },
          }}
        >
          {cards.map((card, idx) => (
            <motion.div
              key={card.title}
              className="p-4 relative overflow-hidden flex flex-col gap-2 bg-card lg:p-10 md:p-6 shadow-[inset_0px_4px_0px_rgba(250,113,106,1)]"
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.7,
                ease: 'easeOut',
              }}
            >
              <h1 className="flex lg:text-xl gap-2 lg:items-center md:items-start md:text-sm ">
                {card.icon}
                {card.title}
              </h1>
              <p className="text-sm text-secondary">{card.description}</p>
              <CardSpotlight />
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </Container>
  )
}

const CardSpotlight = () => {
  return (
    <svg className="absolute bottom-0 right-0" width="584" height="517" viewBox="0 0 584 517" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g filter="url(#filter0_f_3_16)">
        <path d="M209.452 221.708C200.952 260.208 176.952 272.708 265.452 316.208H383.952C381.952 307.708 375.052 288.308 363.452 278.708C348.952 266.708 357.452 182.708 287.452 203.208C217.452 223.708 217.952 183.208 209.452 221.708Z" fill="#D9D9D9" fillOpacity="0.2"/>
      </g>
      <defs>
        <filter id="filter0_f_3_16" x="0" y="0" width="583.952" height="516.208" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix"/>
          <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
          <feGaussianBlur stdDeviation="100" result="effect1_foregroundBlur_3_16"/>
        </filter>
      </defs>
    </svg>
  )
}

export default ProblemSection