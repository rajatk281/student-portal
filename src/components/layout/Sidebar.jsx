import React from 'react'
import Image from 'next/image'

const Sidebar = ({isOpen}) => {
  return (
    <section>
      <div className={`z-20 bg-neutral-900 min-h-screen md:w-[20%] w-[60%] fixed top-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300  `}>
        Sidebar
      </div>
    </section>
  )
} 

export default Sidebar