'use client'

import { useEffect } from "react";
import { useDispatch } from "react-redux"

import axios from "axios";

const AuthInitializer = () => {
  const dispatch = useDispatch()
  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) return;

    axios.get('http://localhost:5000/api/user/me', {
      headers: {
        Authorization: `Bearer ${token}`
      },
    })
      .then((res) => {
        dispatch(setUser(res?.data?.user));
      })
      .catch((err) => {
        console.error('Toke error: ', err);
        localStorage.removeItem('token');
        dispatch(clearUser());
      })
  }, [dispatch])

  return null;
}

export default AuthInitializer;
