import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import {
  Bell,
  Bookmark,
  Compass,
  Home,
  LogOut,
  MessageCircle,
  Settings,
  Sparkles,
  User,
} from 'lucide-react'
import useAuth from '../../hooks/useAuth'

const navigation = [
  {
    label: 'Home',
    path: '/',
    icon: Home,
  },
  {
    label: 'Explore',
    path: '/explore',
    icon: Compass,
  },
  {
    label: 'Messages',
    path: '/messages',
    icon: MessageCircle,
  },
  {
    label: 'Notifications',
    path: '/notifications',
    icon: Bell,
  },
  {
    label: 'Bookmarks',
    path: '/bookmarks',
    icon: Bookmark,
  },
  {
    label: 'Profile',
    path: '/profile',
    icon: User,
  },
  {
    label: 'Settings',
    path: '/settings',
    icon: Settings,
  },
]

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false)
  const { user, logout } = useAuth()

  return (
    <aside
      className={`fixed left-0 top-0 z-40 hidden h-screen border-r border-slate-200 bg-white transition-all duration-300 lg:block ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      <div className="flex h-full flex-col p-4">
        <button
          onClick={() => setCollapsed((value) => !value)}
          className={`mb-8 flex items-center ${
            collapsed ? 'justify-center' : 'gap-3'
          }`}
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 via-fuchsia-500 to-orange-400">
            <Sparkles className="h-5 w-5 text-white" />
          </div>

          {!collapsed && (
            <span
              className="text-2xl font-extrabold text-slate-900"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              Pixora
            </span>
          )}
        </button>

        <nav className="flex flex-1 flex-col gap-2">
          {navigation.map((item) => {
            const Icon = item.icon

            return (
              <NavLink
                key={item.label}
                to={item.path}
                className={({ isActive }) =>
                  `group flex items-center rounded-xl px-3 py-3 transition ${
                    isActive
                      ? 'bg-violet-50 text-violet-600'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  } ${
                    collapsed
                      ? 'justify-center'
                      : 'gap-3'
                  }`
                }
              >
                <Icon className="h-5 w-5 shrink-0" />

                {!collapsed && (
                  <span className="text-sm font-medium">
                    {item.label}
                  </span>
                )}
              </NavLink>
            )
          })}
        </nav>

        <div
          className={`mb-3 border-t border-slate-100 pt-4 ${
            collapsed ? 'flex justify-center' : ''
          }`}
        >
          {!collapsed && user && (
            <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
              <img
                src={user.avatar}
                alt={user.name}
                className="h-10 w-10 rounded-full object-cover"
              />

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-slate-900">
                  {user.name}
                </p>

                <p className="truncate text-xs text-slate-500">
                  @{user.username}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* <button
          onClick={logout}
          className={`flex items-center rounded-xl px-3 py-3 text-sm font-medium text-red-500 transition hover:bg-red-50 ${
            collapsed
              ? 'justify-center'
              : 'gap-3'
          }`}
        >
          <LogOut className="h-5 w-5" />

          {!collapsed && <span>Logout</span>}
        </button> */}
      </div>
    </aside>
  )
}

export default Sidebar