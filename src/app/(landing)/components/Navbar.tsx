'use client'

import Container from '@/components/common/container'
import { MoveRightIcon } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'
import { useFormModal } from '@/context/FormProvider'


const navigation = [
    {
        title : 'Home',
        href : '/'
    },
    {
        title : 'Vision',
        href : '/vision'
    },
    {
        title : 'Solution',
        href : '/#solution'
    },
    // {
    //     title : 'Blog',
    //     href : '/blog'
    // }
]

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false)
  const path = usePathname();
  const [activeSectionId, setActiveSectionId] = React.useState<string>('')
  const { openForm } = useFormModal()

  // Observe sections to highlight active in-page link on home
  React.useEffect(() => {
    if (path !== '/') return

    const sectionIds = navigation
      .filter(item => item.href.startsWith('/#'))
      .map(item => item.href.split('#')[1])
      .filter(Boolean) as string[]

    const elements = sectionIds
      .map(id => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el)

    if (elements.length === 0) return

    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter(e => e.isIntersecting)
        .sort((a, b) => (b.intersectionRatio - a.intersectionRatio))
      if (visible[0]?.target?.id) {
        setActiveSectionId(visible[0].target.id)
      } else if (window.scrollY < (elements[0]?.offsetTop ?? 0) - 10) {
        setActiveSectionId('')
      }
    }, {
      root: null,
      threshold: [0.3, 0.6, 0.9],
      rootMargin: '-20% 0px -60% 0px'
    })

    elements.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [path])

  const handleNavClick = (e: React.MouseEvent, href: string) => {
    const isHashLink = href.startsWith('/#')
    if (!isHashLink) {
      setIsOpen(false)
      return
    }

    const targetId = href.split('#')[1]
    if (path === '/') {
      e.preventDefault()
      const target = document.getElementById(targetId)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        setIsOpen(false)
      }
    } else {
      setIsOpen(false)
    }
  }

  const hasActiveSection = path === '/' && navigation.some(item => item.href.startsWith('/#') && activeSectionId === item.href.split('#')[1])

  return (
    <Container>
        <div className='flex items-center justify-between relative z-10 '>
            <LogoContainer></LogoContainer>

            {/* Desktop nav */}
            <div className='hidden md:flex gap-7'>
                {navigation.map((data, index) => {
                    const isHashLink = data.href.startsWith('/#')
                    let isActive = false
                    if (data.href === '/') {
                      isActive = path === '/' && !hasActiveSection
                    } else if (isHashLink) {
                      isActive = path === '/' && activeSectionId === data.href.split('#')[1]
                    } else {
                      isActive = data.href === path
                    }
                    return (
                        <Link
                          key={index}
                          href={data.href}
                          scroll={isHashLink ? false : true}
                          onClick={(e) => handleNavClick(e, data.href)}
                          className={`${isActive ? 'text-primary' : ''} `}
                        >
                          {data.title}
                        </Link>
                )
                })}
            </div>

            {/* CTA (desktop) */}
            <div className='cta | bg-primary rounded-lg text-black text-sm cursor-pointer shadow-[inset_0px_-4px_4px_rgba(0,0,0,0.25),0px_10px_10px_rgba(16,16,16,1)] hidden md:block'>
                <button className='p-2 flex items-center gap-2 cursor-pointer' onClick={openForm}>Early Access <MoveRightIcon size={12}></MoveRightIcon></button>
            </div>

            {/* Mobile hamburger */}
            <button
              className='md:hidden inline-flex flex-col items-center justify-center gap-1.5 p-2 rounded-lg border border-zinc-800 bg-zinc-900/50'
              aria-label='Toggle menu'
              aria-expanded={isOpen}
              aria-controls='mobile-menu'
              onClick={() => setIsOpen((open) => !open)}
            >
              <span className={`block h-0.5 w-6 bg-white transition-transform ${isOpen ? 'translate-y-2 rotate-45' : ''}`}></span>
              <span className={`block h-0.5 w-6 bg-white transition-opacity ${isOpen ? 'opacity-0' : 'opacity-100'}`}></span>
              <span className={`block h-0.5 w-6 bg-white transition-transform ${isOpen ? '-translate-y-2 -rotate-45' : ''}`}></span>
            </button>
        </div>

        {/* Mobile menu panel */}
        <div
          id='mobile-menu'
          className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-300 ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
        >
          <div className='mt-3 rounded-xl border border-zinc-800 bg-zinc-900/70 backdrop-blur p-4 flex flex-col gap-4'>
                {navigation.map((data, index) => {
                    const isHashLink = data.href.startsWith('/#')
                    let isActive = false
                    if (data.href === '/') {
                      isActive = path === '/' && !hasActiveSection
                    } else if (isHashLink) {
                      isActive = path === '/' && activeSectionId === data.href.split('#')[1]
                    } else {
                      isActive = data.href === path
                    }
                    return (
                        <Link
                          key={index}
                          href={data.href}
                          scroll={isHashLink ? false : true}
                          onClick={(e) => handleNavClick(e, data.href)}
                          className={`${isActive ? 'text-primary' : ''} `}
                        >
                          {data.title}
                        </Link>
                )
                })}
            <div className='cta | bg-primary rounded-xl text-black text-sm cursor-pointer shadow-[inset_0px_-4px_4px_rgba(0,0,0,0.25),0px_10px_10px_rgba(16,16,16,1)]'>
              <button className='w-full p-2 flex items-center justify-center gap-2 cursor-pointer' onClick={() => { openForm(); setIsOpen(false); }}>Early Access <MoveRightIcon size={12}></MoveRightIcon></button>
            </div>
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