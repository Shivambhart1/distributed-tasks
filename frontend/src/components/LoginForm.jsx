'use client';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

import { setUser } from '@/store/userSlice';
import { FORM_VALUES } from '@/constants';
import toast from 'react-hot-toast';
import axios from 'axios';

import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { grotesk } from '@/fonts';

const LoginForm = () => {
  const { user } = useSelector((state) => state.user);
  const { push } = useRouter()
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [loading, setLoading] = useState(false);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      push('/dashboard');
    }
  }, [user])

  const togglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      toast.error('Email and password are required');
      return;
    }

    if (!emailRegex.test(formData.email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post('http://localhost:5000/api/user/login', formData);
      if (res?.data?.message === 'Login successful') {
        localStorage.setItem('token', res?.data?.token);
        dispatch(setUser(res?.data.user));
      }
      toast.success(res.data.message || 'Login successful');
      push('/dashboard');
    } catch (error) {
      toast.error(error?.response?.data?.error || 'An error occurred during login');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const isFormValid =
    formData.email &&
    formData.password &&
    emailRegex.test(formData.email);

  return (
    <div className="min-h-screen bg-gradient-to-br flex items-center justify-center p-4">
      <form
        autoComplete="off"
        onSubmit={handleSubmit}
        className="flex flex-col gap-8 p-10 w-full max-w-md bg-white shadow-2xl mx-auto border-2 border-gray-200 relative overflow-hidden"
      >
        <div className={`relative z-10  ${grotesk.className}`}>
          <h2 className={`text-3xl font-extrabold text-center text-teal-800 mb-2`}>Welcome Back</h2>
          <p className="text-center text-gray-600 text-sm">Please sign in to your account</p>
        </div>

        {FORM_VALUES?.map(({ name, type, label }) => (
          <div key={name} className="flex flex-col gap-2 relative z-10 group">
            <label htmlFor={name} className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
              {label}
            </label>
            <div className="relative">
              <input
                type={type === 'password' && isPasswordVisible ? 'text' : type}
                id={name}
                name={name}
                value={formData[name] || ''}
                onChange={handleChange}
                autoComplete={type === 'password' ? 'new-password' : 'off'}
                className="[&::-ms-reveal]:hidden [&::-webkit-credentials-auto-fill-button]:hidden w-full border-2 border-gray-300 focus:border-blue-600 focus:ring-0 px-4 py-3 text-sm outline-none transition-all duration-300 bg-gray-50 focus:bg-white hover:border-gray-400"
                placeholder={`Enter your ${label.toLowerCase()}`}
              />
              {type === 'password' && (
                <button
                  type="button"
                  onClick={togglePasswordVisibility}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none"
                >
                  {isPasswordVisible ? <FaEyeSlash /> : <FaEye />}
                </button>
              )}
            </div>
          </div>
        ))}

        <button
          type="submit"
          disabled={!isFormValid || loading}
          className={`relative z-10 mt-4 bg-purple-600 text-white py-3 px-6 transition duration-300 ${!isFormValid || loading
              ? 'opacity-50 cursor-not-allowed'
              : 'hover:bg-purple-700'
            }`}
        >
          {loading ? 'Signing In...' : 'Sign In'}
        </button>
        <div className='text-center text-gray-600 text-sm mt-4'>
          <span>New user? <Link href="/signup" className="text-blue-600 hover:text-blue-800">Sign Up</Link></span>
        </div>
      </form>
    </div>
  );
};

export default LoginForm;