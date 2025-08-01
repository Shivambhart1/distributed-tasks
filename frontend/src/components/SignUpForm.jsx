'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import axios from 'axios';

import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

import { grotesk } from '@/fonts';
import { clearUser } from '@/store/userSlice';

const SignupForm = () => {
  const { push } = useRouter();
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [loading, setLoading] = useState(false);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const passwordRules = {
    minLength: (pwd) => pwd.length >= 8,
    hasUpperCase: (pwd) => /[A-Z]/.test(pwd),
    hasNumber: (pwd) => /\d/.test(pwd),
    hasSpecialChar: (pwd) => /[!@#$%^&*(),.?":{}|<>]/.test(pwd),
  };

  const isPasswordValid = Object.values(passwordRules).every((rule) =>
    rule(formData.password)
  );

  const isFormValid =
    emailRegex.test(formData.email) && isPasswordValid;

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      push('/dashboard');
    }
  })

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isFormValid) {
      toast.error('Please fill all fields correctly.');
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post('http://localhost:5000/api/user/signup', formData);

      toast.success('Signup successful!');
      dispatch(clearUser());
      localStorage.removeItem('token');
      push('/login');
    } catch (error) {
      toast.error(error?.response?.data?.error || 'Signup failed');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-8 p-10 w-full max-w-md bg-white shadow-2xl border-2 border-gray-200"
      >
        <div className={`relative z-10 ${grotesk.className}`}>
          <h2 className="text-3xl font-extrabold text-center text-teal-800 mb-2">Create Account</h2>
          <p className="text-center text-gray-600 text-sm">Sign up to get started</p>
        </div>

        <div className="flex flex-col gap-2 z-10">
          <label className="text-sm font-semibold text-gray-700 uppercase tracking-wide" htmlFor="email">
            Email
          </label>
          <input
            name="email"
            type="email"
            id="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            className="w-full border-2 border-gray-300 focus:border-blue-600 px-4 py-3 bg-gray-50 focus:bg-white"
          />
        </div>

        <div className="flex flex-col gap-2 z-10">
          <label className="text-sm font-semibold text-gray-700 uppercase tracking-wide" htmlFor="password">
            Password
          </label>
          <div className="relative">
            <input
              name="password"
              type={isPasswordVisible ? 'text' : 'password'}
              id="password"
              value={formData.password}
              onChange={handleChange}
              autoComplete="new-password"
              placeholder="Enter your password"
              className="w-full border-2 border-gray-300 focus:border-blue-600 px-4 py-3 bg-gray-50 focus:bg-white"
            />
            <button
              type="button"
              onClick={() => setIsPasswordVisible(!isPasswordVisible)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500"
            >
              {isPasswordVisible ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          <div className="mt-2 text-sm text-gray-600 space-y-1">
            <p className="font-medium">Password must contain:</p>
            <ul className="pl-5 space-y-1">
              {Object.entries(passwordRules).map(([key, check]) => {
                const labels = {
                  minLength: "At least 8 characters",
                  hasUpperCase: "One uppercase letter",
                  hasNumber: "One number",
                  hasSpecialChar: "One special character",
                };

                return (
                  <li key={key} className={`flex items-center gap-2 ${check(formData.password) ? 'text-green-600' : 'text-red-500'}`}>
                    <span>{check(formData.password) ? '✔️' : '❌'}</span>
                    <span>{labels[key]}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <button
          type="submit"
          disabled={!isFormValid || loading}
          className={`bg-purple-600 text-white py-3 px-6 transition ${!isFormValid || loading
            ? 'opacity-50 cursor-not-allowed'
            : 'hover:bg-purple-700'}`}
        >
          {loading ? 'Signing Up...' : 'Sign Up'}
        </button>

        <div className="text-center text-gray-600 text-sm mt-4">
          Already have an account?{' '}
          <Link href="/login" className="text-blue-600 hover:text-blue-800">
            Login
          </Link>
        </div>
      </form>
    </div>
  );
};

export default SignupForm;
