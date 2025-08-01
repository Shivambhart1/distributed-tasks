import { useState } from 'react';

import { COUNTRY_CODES } from '@/constants';
import { grotesk } from '@/fonts';
import axios from 'axios';
import toast from 'react-hot-toast';
import {
  FaEye,
  FaEyeSlash,
  FaUser,
  FaMailBulk,
  FaPhone,
  FaLock
} from 'react-icons/fa';

const CreateAgentForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    countryCode: '+1',
    address: '',
    password: ''
  });

  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.mobile.trim()) {
      newErrors.mobile = 'Mobile number is required';
    } else if (!/^\d{10,15}$/.test(formData.mobile.replace(/\s/g, ''))) {
      newErrors.mobile = 'Please enter a valid mobile number';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
      newErrors.password = 'Password must contain uppercase, lowercase, and number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));

      const res = await axios.post('http://localhost:5000/api/agent/add', {
        ...formData,
      })

      console.log('Agent data:', {
        ...formData,
        mobile: `${formData.countryCode}${formData.mobile}`
      });
      console.log('res: ', res)

      toast.success(res?.data?.message || 'Agent added successfully');

      setFormData({
        name: '',
        email: '',
        mobile: '',
        countryCode: '+1',
        address: '',
        password: ''
      });
    } catch (error) {
      toast.error(error?.response?.data?.error || 'An error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const passwordRules = {
    minLength: (pwd) => pwd.length >= 8,
    hasUpperCase: (pwd) => /[A-Z]/.test(pwd),
    hasLowerCase: (pwd) => /[a-z]/.test(pwd),
    hasNumber: (pwd) => /\d/.test(pwd),
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-blue-50 to-purple-50">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-8 p-10 w-full max-w-2xl bg-white shadow-2xl border-2 border-gray-200"
      >
        <div className={`relative z-10 ${grotesk.className}`}>
          <h2 className="text-3xl font-extrabold text-center text-teal-800 mb-2">Create New Agent</h2>
          <p className="text-center text-gray-600 text-sm">Enter agent details to create a new account</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 z-10">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-700 uppercase tracking-wide" htmlFor="name">
              Full Name *
            </label>
            <div className="relative">
              <FaUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                className={`w-full border-2 ${errors.name ? 'border-red-500' : 'border-gray-300'} focus:border-blue-600 pl-10 pr-4 py-3 bg-gray-50 focus:bg-white`}
                placeholder="Enter agent's full name"
              />
            </div>
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-700 uppercase tracking-wide" htmlFor="email">
              Email Address *
            </label>
            <div className="relative">
              <FaMailBulk className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                autoComplete='off'
                type="email"
                id="email"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                className={`w-full border-2 ${errors.email ? 'border-red-500' : 'border-gray-300'} focus:border-blue-600 pl-10 pr-4 py-3 bg-gray-50 focus:bg-white`}
                placeholder="agent@example.com"
              />
            </div>
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-700 uppercase tracking-wide" htmlFor="mobile">
              Mobile Number *
            </label>
            <div className="flex gap-2">
              <select
                value={formData.countryCode}
                onChange={(e) => handleChange('countryCode', e.target.value)}
                className="w-24 border-2 border-gray-300 focus:border-blue-600 px-3 py-3 bg-gray-50 focus:bg-white"
              >
                {COUNTRY_CODES.map((country) => (
                  <option key={country.code} value={country.code}>
                    {country.code}
                  </option>
                ))}
              </select>
              <div className="relative flex-1">
                <FaPhone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="tel"
                  id="mobile"
                  value={formData.mobile}
                  onChange={(e) => handleChange('mobile', e.target.value)}
                  className={`w-full border-2 ${errors.mobile ? 'border-red-500' : 'border-gray-300'} focus:border-blue-600 pl-10 pr-4 py-3 bg-gray-50 focus:bg-white`}
                  placeholder="1234567890"
                />
              </div>
            </div>
            {errors.mobile && <p className="text-red-500 text-sm mt-1">{errors.mobile}</p>}
            <p className="text-gray-500 text-xs mt-1">Enter number without country code</p>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-700 uppercase tracking-wide" htmlFor="address">
              Address *
            </label>
            <div className="relative">
              <FaUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                id="address"
                value={formData.address}
                onChange={(e) => handleChange('address', e.target.value)}
                className={`w-full border-2 ${errors.address ? 'border-red-500' : 'border-gray-300'} focus:border-blue-600 pl-10 pr-4 py-3 bg-gray-50 focus:bg-white`}
                placeholder="Enter agent's address"
              />
            </div>
            {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-700 uppercase tracking-wide" htmlFor="password">
              Password *
            </label>
            <div className="relative">
              <FaLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                value={formData.password}
                onChange={(e) => handleChange('password', e.target.value)}
                className={`w-full border-2 ${errors.password ? 'border-red-500' : 'border-gray-300'} focus:border-blue-600 pl-10 pr-10 py-3 bg-gray-50 focus:bg-white`}
                placeholder="Enter secure password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
            {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
          </div>

          <div className="flex flex-col gap-2">
            <div className="mt-2 text-sm text-gray-600 space-y-1">
              <p className="font-medium">Password must contain:</p>
              <ul className="pl-5 space-y-1">
                {Object.entries(passwordRules).map(([key, check]) => {
                  const labels = {
                    minLength: "At least 8 characters",
                    hasUpperCase: "One uppercase letter",
                    hasLowerCase: "One lowercase letter",
                    hasNumber: "One number",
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
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className={`bg-purple-600 text-white py-3 px-6 transition ${isSubmitting ? 'opacity-50 cursor-not-allowed' : 'hover:bg-purple-700'
            }`}
        >
          {isSubmitting ? 'Adding Agent...' : 'Add Agent'}
        </button>
      </form>
    </div>
  );
};

export default CreateAgentForm;