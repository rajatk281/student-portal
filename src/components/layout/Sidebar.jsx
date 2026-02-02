import React from 'react'
import Image from 'next/image'
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar'

const Sidebar = ({ isOpen }) => {
  return (
    <section className={`z-20 flex-col items- bg-sidebar transition-transform ease-in-out duration-300 border-r border-neutral-600 min-h-screen md:w-[20%] w-1/2 fixed top-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}  `}>
      <div className='flex'>
        <Image className='w-fit' src='/images/student.jpg' alt='student image' width={300} height={200} />
      </div>
      <div className=' lg:p-12 p-6 xl:p-16 md:p-4 sm:text-sm '>
        <ul className='gap-2 flex flex-col select-none '>
          <li className=' cursor-pointer px:2 md:px-4 py-1.5 w-36 rounded-xl hover:bg-card'>Dashboard</li>
          <li className=' cursor-pointer px:2 md:px-4 py-1.5 w-36 rounded-xl hover:bg-card'>Time Table</li>
          <li className=' cursor-pointer px:2 md:px-4 py-1.5 w-36 rounded-xl hover:bg-card'>Performance</li>
          <li className=' cursor-pointer px:2 md:px-4 py-1.5 w-36 rounded-xl hover:bg-card'>Vault</li>
          <li className=' cursor-pointer px:2 md:px-4 py-1.5 w-36 rounded-xl hover:bg-card'>Dashboard</li>
        </ul> 
      </div>
      <div className='border flex mt-4 mx-10 gap-4 items-center rounded-4xl px-4 py-1 '>
        <div className=' flex justify-center items-center'>
          <Avatar>
            <AvatarImage src="https://github.com/shadcn.png" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
        </div>
        <div className='pb-1'>
          <p>name</p>
          <p className="text-sm text-neutral-400 font-light leading-4">username</p>
        </div>
      </div>
    </section>
  )
}

export default Sidebar