import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Menu, X, LogOut, User, FolderKanban } from 'lucide-react'
import { useState } from 'react'

const Navbar = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <nav className="bg-slate-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <FolderKanban className="h-8 w-8 text-emerald-400" />
            <span className="font-bold text-xl">ProjectHub</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-4">
            {!user ? (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-md text-slate-300 hover:text-white hover:bg-slate-800 transition"
                >
                  Student Login
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 rounded-md bg-emerald-500 text-white hover:bg-emerald-600 transition"
                >
                  Register
                </Link>
                <Link
                  to="/admin/login"
                  className="px-4 py-2 rounded-md text-slate-300 hover:text-white hover:bg-slate-800 transition"
                >
                  Admin
                </Link>
              </>
            ) : (
              <>
                <div className="flex items-center space-x-2 text-slate-300">
                  <User className="h-5 w-5" />
                  <span>{user.name}</span>
                  <span className="text-xs bg-slate-700 px-2 py-1 rounded">{user.role}</span>
                </div>
                <Link
                  to={user.role === 'admin' ? '/admin/dashboard' : '/dashboard'}
                  className="px-4 py-2 rounded-md text-slate-300 hover:text-white hover:bg-slate-800 transition"
                >
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-1 px-4 py-2 rounded-md text-slate-300 hover:text-white hover:bg-red-600 transition"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            {!user ? (
              <>
                <Link
                  to="/login"
                  className="block px-4 py-2 rounded-md text-slate-300 hover:text-white hover:bg-slate-800"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Student Login
                </Link>
                <Link
                  to="/register"
                  className="block px-4 py-2 rounded-md bg-emerald-500 text-white hover:bg-emerald-600"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Register
                </Link>
                <Link
                  to="/admin/login"
                  className="block px-4 py-2 rounded-md text-slate-300 hover:text-white hover:bg-slate-800"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Admin
                </Link>
              </>
            ) : (
              <>
                <div className="px-4 py-2 text-slate-300">
                  <span>{user.name}</span>
                  <span className="ml-2 text-xs bg-slate-700 px-2 py-1 rounded">{user.role}</span>
                </div>
                <Link
                  to={user.role === 'admin' ? '/admin/dashboard' : '/dashboard'}
                  className="block px-4 py-2 rounded-md text-slate-300 hover:text-white hover:bg-slate-800"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Dashboard
                </Link>
                <button
                  onClick={() => { handleLogout(); setIsMenuOpen(false); }}
                  className="block w-full text-left px-4 py-2 rounded-md text-slate-300 hover:text-white hover:bg-red-600"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
