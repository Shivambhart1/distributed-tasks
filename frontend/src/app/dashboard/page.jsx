'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import CreateAgentForm from '@/components/CreateAgentForm';

const DashboardPage = () => {
  const { push } = useRouter();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);

    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    if (!token) {
      push('/login');
    }
  }, [push]);

  if (!isMounted) return null;

  return (
    <div>
      <CreateAgentForm />
    </div>
  );
};

export default DashboardPage;
