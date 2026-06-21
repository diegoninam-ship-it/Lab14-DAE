import { Outlet } from 'react-router-dom'
import Navbar from '@/components/NavBar'
import Footer from '@/components/Footer'

export default function Layout() {
  return (
    <div className="min-h-[100dvh] bg-background text-foreground flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}