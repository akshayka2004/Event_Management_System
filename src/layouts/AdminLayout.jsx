import React from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { 
  LayoutDashboard, 
  Calendar, 
  Users, 
  LogOut, 
  ChevronRight,
  PlusCircle,
  Home
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

const AdminLayout = () => {
  const { signOut, profile } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    const { error } = await signOut()
    if (error) {
      toast.error(error.message)
    } else {
      toast.success('Logged out successfully')
      navigate('/admin/login')
    }
  }

  const navItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Manage Events', path: '/admin/events', icon: Calendar },
    { name: 'Registrations', path: '/admin/registrations', icon: Users },
  ]

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 border-r border-gray-200 bg-white">
        <div className="flex h-16 items-center border-b border-gray-100 px-6">
          <Link to="/admin/dashboard" className="flex items-center gap-2 font-bold text-primary-600">
            <span className="text-xl">AdminHub</span>
          </Link>
        </div>
        <nav className="mt-6 space-y-1 px-4">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-primary-50 text-primary-600'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`
              }
            >
              <item.icon className="h-4 w-4" />
              {item.name}
            </NavLink>
          ))}
          <Link
            to="/admin/events/new"
            className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-50 hover:text-gray-900"
          >
            <PlusCircle className="h-4 w-4" />
            Create Event
          </Link>
        </nav>
        <div className="absolute bottom-0 w-64 border-t border-gray-100 p-4">
          <div className="flex items-center gap-3 px-2 py-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-100 text-sm font-bold text-primary-600">
              {profile?.full_name?.charAt(0) || 'A'}
            </div>
            <div className="overflow-hidden">
              <p className="truncate text-sm font-medium text-gray-900">{profile?.full_name || 'Admin'}</p>
              <p className="truncate text-xs text-gray-500">{profile?.role}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="mt-2 flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-red-600 transition-colors hover:bg-red-50"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <header className="flex h-16 items-center justify-between border-b border-gray-200 bg-white px-8">
          <div className="flex items-center gap-2 text-sm text-gray-500">
             <Home className="h-4 w-4" />
             <ChevronRight className="h-4 w-4" />
             <span className="font-medium text-gray-900 capitalize">
                {window.location.pathname.split('/').pop().replace('-', ' ')}
             </span>
          </div>
          <Link to="/" className="text-sm font-medium text-primary-600 hover:underline">
            View Website
          </Link>
        </header>
        <main className="flex-1 overflow-y-auto p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default AdminLayout
