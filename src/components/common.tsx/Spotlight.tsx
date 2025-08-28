import Image from 'next/image'
import React from 'react'

const Spotlight = () => {
  return (
    <div>
        <SpotlightLeft></SpotlightLeft>
        <SpotlightRight></SpotlightRight>
    </div>
  )
}

export default Spotlight



const SpotlightLeft = () => {
    return <svg className = "absolute top-0 left-0 -z-1" width="1105" height="1126" viewBox="0 0 1105 1126" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g filter="url(#filter0_f_2_9)">
        <path d="M3 581.5V3C127.5 72.1667 385.4 260.9 421 462.5C465.5 714.5 840.5 255.008 652 581.5C501.2 842.693 156.5 690.331 3 581.5Z" fill="#D9D9D9" fillOpacity="0.1"/>
    </g>
    <defs>
        <filter id="filter0_f_2_9" x="-397" y="-397" width="1501.63" height="1522.72" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feFlood floodOpacity="0" result="BackgroundImageFix"/>
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
            <feGaussianBlur stdDeviation="200" result="effect1_foregroundBlur_2_9"/>
        </filter>
    </defs>
</svg>
} 

const SpotlightRight = () => {
    return <svg className = "absolute top-0 right-0 z-1" width="1102" height="1123" viewBox="0 0 1102 1123" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g filter="url(#filter0_f_2_10)">
    <path d="M1101.63 578.5V0C977.135 69.1667 719.235 257.9 683.635 459.5C639.135 711.5 264.135 252.008 452.635 578.5C603.435 839.693 948.135 687.331 1101.63 578.5Z" fill="#D9D9D9" fillOpacity="0.1"/>
    </g>
    <defs>
    <filter id="filter0_f_2_10" x="0" y="-400" width="1501.63" height="1522.72" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
    <feFlood floodOpacity="0" result="BackgroundImageFix"/>
    <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
    <feGaussianBlur stdDeviation="200" result="effect1_foregroundBlur_2_10"/>
    </filter>
    </defs>
    </svg>
    
}