import React from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { Calendar, User } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const Navbar = () => {
  const { user, isAdmin } = useAuth()

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold text-primary-600">
          <Calendar className="h-6 w-6" />
          <span>EventHub</span>
        </Link>
        <div className="hidden items-center gap-8 md:flex">
          <NavLink to="/" className={({ isActive }) => `text-sm font-medium transition-colors hover:text-primary-600 ${isActive ? 'text-primary-600' : 'text-gray-600'}`}>
            Home
          </NavLink>
          <NavLink to="/events" className={({ isActive }) => `text-sm font-medium transition-colors hover:text-primary-600 ${isActive ? 'text-primary-600' : 'text-gray-600'}`}>
            Browse Events
          </NavLink>
          {isAdmin && (
            <Link to="/admin/dashboard" className="text-sm font-medium text-gray-600 transition-colors hover:text-primary-600">
              Admin Panel
            </Link>
          )}
        </div>
        <div className="flex items-center gap-4">
          {!user ? (
            <Link to="/admin/login" className="btn-secondary gap-2">
              <User className="h-4 w-4" />
              Admin Login
            </Link>
          ) : (
            <Link to="/admin/dashboard" className="btn-primary">
              Dashboard
            </Link>
          )}
        </div>
      </div>
    </nav>
  )
}

const Footer = () => {
  return (
    <footer className="border-t border-gray-100 bg-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <Link to="/" className="flex items-center gap-2 text-xl font-bold text-primary-600">
              <Calendar className="h-6 w-6" />
              <span>EventHub</span>
            </Link>
            <p className="mt-4 text-sm text-gray-500">
              Discover and register for the latest events in your industry. Simple, fast, and secure.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900">Quick Links</h3>
            <ul className="mt-4 space-y-2">
              <li><Link to="/" className="text-sm text-gray-500 hover:text-primary-600">Home</Link></li>
              <li><Link to="/events" className="text-sm text-gray-500 hover:text-primary-600">Events</Link></li>
              <li><Link to="/admin/login" className="text-sm text-gray-500 hover:text-primary-600">Admin Login</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900">Contact</h3>
            <p className="mt-4 text-sm text-gray-500">
              Email: support@eventhub.com<br />
              Twitter: @eventhub
            </p>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-50 pt-8 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} EventHub. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

const Layout = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default Layout
