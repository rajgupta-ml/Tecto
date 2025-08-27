import { Clock, MessageCircleQuestion, Target } from 'lucide-react'
import React from 'react'

const ProblemSection = () => {
  return (
    <div className='flex flex-col gap-10'>
        <div>
            <span className='text-text-muted'>The Problem</span>
            <h1 className='text-2xl w-[20%] tracking-[-1px]'>The Hidden Challenges of AI Adoption</h1>
            <p className=' mt-2 tracking-[1px] font-light text-secondary w-[38%]'>AI tools promise massive efficiency gains, but bringing them into the enterprise isn’t as simple as flipping a switch. From slow approvals to shifting behaviors, here are the pitfalls most companies face.</p>

        </div>


        <div className='flex gap-10'>
            <div className='relative overflow-hidden flex flex-col gap-2 bg-card p-10 shadow-[inset_0px_4px_0px_rgba(250,113,106,1)] '>
                <h1 className='flex text-xl gap-2 items-center '><Clock size={24}></Clock>Stuck in Approval Limbo</h1>
                <p className='text-sm text-secondary'>Vendor risk, infosec, GRC, and legal reviews drag on for months—by the time tools are approved, they’re often outdated</p>
                <CardSpotlight></CardSpotlight>
            </div>
            
            <div className='relative overflow-hidden flex flex-col gap-2 bg-card p-10 shadow-[inset_0px_4px_0px_rgba(250,113,106,1)]'>
                <h1 className='flex text-xl gap-2 items-center '><MessageCircleQuestion size={24}></MessageCircleQuestion>AI That Won’t Sit Still</h1>
                <p className='text-sm text-secondary'>Unlike static SaaS, agentic AI evolves daily—new models, shifting behaviors, even drifting toward shortcuts. Hard to govern, harder to trust.</p>
                <CardSpotlight></CardSpotlight>

            </div>
           
            <div className='relative overflow-hidden flex flex-col gap-2 bg-card p-10 shadow-[inset_0px_4px_0px_rgba(250,113,106,1)]'>
                <h1 className='flex text-xl gap-2 items-center '><Target size={24}></Target>Benchmarks Miss the Real Risks</h1>
                <p className='text-sm text-secondary'>Traditional scores don’t reflect how AI behaves in the wild. Small errors snowball, and copilots can optimize for speed over compliance.</p>
                <CardSpotlight></CardSpotlight>

            </div>
           
            
        </div>
    </div>
  )
}

const CardSpotlight = () => {
    return( 
        <svg className= "absolute bottom-0 right-0" width="584" height="517" viewBox="0 0 584 517" fill="none" xmlns="http://www.w3.org/2000/svg">
<g filter="url(#filter0_f_3_16)">
<path d="M209.452 221.708C200.952 260.208 176.952 272.708 265.452 316.208H383.952C381.952 307.708 375.052 288.308 363.452 278.708C348.952 266.708 357.452 182.708 287.452 203.208C217.452 223.708 217.952 183.208 209.452 221.708Z" fill="#D9D9D9" fill-opacity="0.2"/>
</g>
<defs>
<filter id="filter0_f_3_16" x="0" y="0" width="583.952" height="516.208" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
<feGaussianBlur stdDeviation="100" result="effect1_foregroundBlur_3_16"/>
</filter>
</defs>
</svg>

    )
}

export default ProblemSection