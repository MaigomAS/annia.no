import { Outlet } from 'react-router-dom'
import { Footer } from './Footer'
import { Navbar } from './Navbar'

export function AppShell() {
  return (
    <div className="min-h-screen bg-radial-fjord font-body text-bone">
      <div className="fixed inset-0 -z-10 bg-grid bg-[size:48px_48px] opacity-45" />
      <div className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-1 old-annia-accent opacity-80" />
      <div className="pointer-events-none fixed -left-28 top-16 -z-10 h-[28rem] w-[28rem] rounded-full annia-orb blur-3xl" />
      <div className="pointer-events-none fixed -right-24 bottom-0 -z-10 h-[24rem] w-[24rem] rounded-full bg-slateNordic/25 blur-3xl" />
      <Navbar />
      <main><Outlet /></main>
      <Footer />
    </div>
  )
}
