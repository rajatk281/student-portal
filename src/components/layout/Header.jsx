import React from 'react'
import ThemeToggle from '../ThemeToggle'
import { Menu } from 'lucide-react'

const Header = ({toggle}) => {
  return (
    <div className='flex justify-between w-full px-6'>
      <button onClick={toggle}>
        <Menu/>
      </button>
      <div className='flex gap-2 md:text-4xl text-2xl font-semibold '>
        <p>Student</p>
        <p className='bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent'>Portal</p>
      </div>
      <ThemeToggle/>

    </div>
  )
}

export default Header