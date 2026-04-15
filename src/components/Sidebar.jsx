import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { 
  LayoutDashboard, 
  FolderPlus, 
  FolderOpen, 
  Users, 
  ClipboardCheck,
  Settings
} from 'lucide-react'

const Sidebar = () => {
  const { user } = useAuth()
  const location = useLocation()

  const studentLinks = [
    { path: '/dashboard', label: 'My Projects', icon: FolderOpen },
    { path: '/submit-project', label: 'Submit Project', icon: FolderPlus },
  ]

  const adminLinks = [
    { path: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/admin/dashboard', label: 'All Projects', icon: ClipboardCheck },
  ]

  const links = user?.role === 'admin' ? adminLinks : studentLinks

  return (
    <aside className="hidden lg:flex lg:flex-col w-64 bg-slate-800 min-h-screen p-4">
      <div className="mb-8">
        <h2 className="text-slate-400 text-sm font-semibold uppercase tracking-wider">
          {user?.role === 'admin' ? 'Admin Panel' : 'Student Portal'}
        </h2>
      </div>

      <nav className="flex-1 space-y-2">
        {links.map((link) => {
          const Icon = link.icon
          const isActive = location.pathname === link.path

          return (
            <Link
              key={link.path + link.label}
              to={link.path}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
                isActive
                  ? 'bg-emerald-500 text-white'
                  : 'text-slate-300 hover:bg-slate-700 hover:text-white'
              }`}
            >
              <Icon className="h-5 w-5" />
              <span>{link.label}</span>
            </Link>
          )
        })}
      </nav>

      <div className="mt-auto pt-4 border-t border-slate-700">
        <div className="flex items-center space-x-3 px-4 py-3 text-slate-400">
          <div className="w-10 h-10 rounded-full bg-slate-600 flex items-center justify-center text-white font-semibold">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="text-white text-sm font-medium">{user?.name}</p>
            <p className="text-xs text-slate-500">{user?.email}</p>
          </div>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
