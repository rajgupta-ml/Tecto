import React, { ReactNode } from 'react'

const Container = ({children} :  {children : ReactNode}) => {
  return (
    <div className='max-w-[90%] mx-auto  py-4 font-sans'>
        {children}
    </div>
  )
}

export default Container