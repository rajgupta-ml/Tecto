import Container from '@/components/common.tsx/container'
import { MoveRightIcon } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
    <Container>
        <div className='flex items-center justify-between relative z-10 '>
            <LogoContainer></LogoContainer>
            <div className='flex gap-7'>
                <Link href={"/"} className='text-primary '>Home</Link>
                <Link href={"/"}>Vision</Link>
                <Link href={"/"}>Solution</Link>
                <Link href={"/"}>Blog</Link>
            </div>


            <div className='cta | bg-primary  rounded-xl text-black text-sm cursor-pointer shadow-[inset_0px_-4px_4px_rgba(0,0,0,0.25),0px_10px_10px_rgba(16,16,16,1)] '>
                <button className=' p-2 flex items-center gap-2 cursor-pointer '>Early Access <MoveRightIcon size={12}></MoveRightIcon></button>
            </div>
        </div>

    </Container>
  )
}


const LogoContainer = () => {
    return (
        <div className='flex items-center'>
            <Image src="/Logo.png" width={60} height={60} alt="Logo" />
            <span className='text-2xl font-medium '>Tecto</span>
        </div>
    )
}
export default Navbar