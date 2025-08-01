'use client';
import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'

import LogoutButton from './LogoutButton'
import { FaUpload } from 'react-icons/fa';
import { grotesk } from '@/fonts'

const Navbar = () => {
  const { user } = useSelector(state => state.user)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <nav className="p-4 bg-slate-800 border-b border-gray-200 flex justify-between items-center drop-shadow-lg">
        <div className='font-bold text-xl text-white'>
          Dashboard
        </div>
        <div className={`${grotesk.className} flex items-center gap-4`}>
        </div>
      </nav>
    )
  }

  return (
    <nav className="p-4 bg-slate-800 border-b border-gray-200 flex justify-between items-center drop-shadow-lg">
      <div className='font-bold text-xl text-white flex items-center gap-4'>
        Dashboard
        <button 
          onClick={() => window.location.href = '/distributed-tasks'} 
          className='bg-white/10 border border-white/20 text-white px-3 py-1.5 rounded-full text-sm font-medium shadow-sm flex items-center gap-2 cursor-pointer'
        >
          Upload
          <FaUpload />
        </button>
      </div>
      <div className={`${grotesk.className} flex items-center gap-4`}>
        {user?.email &&
          <span className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-3 py-1.5 rounded-full text-sm font-medium shadow-sm">
            Logged in as: {user?.email.split('@')[0]}
          </span>
        }
        {user && <LogoutButton />}
      </div>
    </nav>
  )
}

export default Navbar