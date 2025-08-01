'use client'
import { useState } from 'react';
import { useRouter } from 'next/navigation';

import { clearUser } from '@/store/userSlice';
import { useDispatch } from 'react-redux';

import toast from 'react-hot-toast';
import {
  FaSignOutAlt
} from "react-icons/fa"

const LogoutButton = () => {
  const { push } = useRouter()
  const dispatch = useDispatch()
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = () => {
    setLoggingOut(true);
    try {
      localStorage.removeItem('token');
      dispatch(clearUser());
      setLoggingOut(false);
      push('/login');
      toast.success('Logged out successfully');
    } catch(error) {
      console.error('Logout error: ', error);
    }
  }

  return (
    <button 
      onClick={handleLogout}
      className='bg-red-500 hover:bg-orange-600 text-white text-lg font-semibold px-6 py-1.5 rounded-lg cursor-pointer transition-all duration-300 ease-in-out shadow-lg hover:shadow-xl hover:transform active:transform active:translate-y-0 active:shadow-md border-2 border-orange-600 hover:border-orange-700 flex items-center gap-2'
    >
      {loggingOut ? 'Logging out...' : 'Logout'} <FaSignOutAlt />
    </button>
  )
}

export default LogoutButton