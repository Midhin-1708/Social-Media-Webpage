import { NavLink } from 'react-router-dom'
import {
  Bell,
  Compass,
  Home,
  Plus,
  User,
} from 'lucide-react'

const items = [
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
    label: 'Create',
    path: '/',
    icon: Plus,
  },
  {
    label: 'Notifications',
    path: '/notifications',
    icon: Bell,
  },
  {
    label: 'Profile',
    path: '/profile',
    icon: User,
  },
]

const BottomNavigation = () => {
  return (
    <nav className="fixed bottom-0 left-0 z-40 flex w-full items-center justify-around border-t border-slate-200 bg-white/95 px-2 py-2 backdrop-blur lg:hidden">
      {items.map((item) => {
        const Icon = item.icon

        if (item.label === 'Create') {
          return (
            <button
              key={item.label}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 via-fuchsia-500 to-orange-400 text-white shadow-lg shadow-violet-200"
            >
              <Icon className="h-5 w-5" />
            </button>
          )
        }

        return (
          <NavLink
            key={item.label}
            to={item.path}
            className={({ isActive }) =>
              `flex flex-col items-center gap-0.5 rounded-xl px-3 py-1.5 ${
                isActive ? 'text-violet-600' : 'text-slate-400'
              }`
            }
          >
            <Icon className="h-5 w-5" />

            <span className="text-[10px] font-medium">
              {item.label}
            </span>
          </NavLink>
        )
      })}
    </nav>
  )
}

export default BottomNavigation