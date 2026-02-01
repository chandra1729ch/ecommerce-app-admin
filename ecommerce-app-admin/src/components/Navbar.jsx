import React from 'react'
import {assets} from '../assets/assets.js'
import { useEffect } from 'react'

const Navbar = ({setToken}) => {
  const logoutHandler = () => {
    localStorage.removeItem('token');
    setToken("");
  }
  return (
    <div className='flex items-center py-2 px-[4%] justify-between'>
      <img className='w-[max(10%,80px)]' src={assets.logo} alt="Logo" />
      <button onClick={logoutHandler} className='bg-gray-600 text-white px-5 py-2 sm:px-7 sm:py-2 rounded-full text-xs sm:'>Logout</button>
    </div>
  )
}

export default Navbar
