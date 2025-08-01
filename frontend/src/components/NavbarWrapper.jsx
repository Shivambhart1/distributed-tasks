'use client'

import { usePathname } from "next/navigation"
import Navbar from "./Navbar"


const NavbarWrapper = () => {
  const pathname = usePathname();
  const isNotDashboardPage = pathname !== '/dashboard';

  if(isNotDashboardPage) return null

  return <Navbar />
}

export default NavbarWrapper