import React from 'react'
import { assets } from '../../assets/assets'
import SocialIcons from '../SocialIcons'

const Footer = () => {
  return (
    <footer className="flex flex-col-reverse md:flex-row items-center justify-between w-full px-4 md:px-8 border-t border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900">
      
      {/* Left side: logo + text */}
      <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto text-center md:text-left">
        <img className="hidden md:block w-20" src={assets.logo} alt="logo" />
        <div className="hidden md:block h-7 w-px bg-gray-400 dark:bg-gray-600"></div>
        <p className="py-4 text-xs md:text-sm text-gray-500 dark:text-gray-400">
          Copyright 2025 © Smart. All Rights Reserved.
        </p>
      </div>

      {/* Right side: social icons */}
      <div className="pb-4 md:pb-0">
        
      </div>
    </footer>
  )
}

export default Footer
