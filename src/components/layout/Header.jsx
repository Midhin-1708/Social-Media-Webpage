import { Bell, MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import useAuth from '../../hooks/useAuth'

const Header = () => {
  const { user } = useAuth()

  return (
    <header className="sticky top-0 z-30 w-full border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="flex h-16 w-full items-center px-4 sm:px-6 lg:px-8">
        <Link to="/" className="lg:hidden">
          <span
            className="text-2xl font-extrabold text-slate-900"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            Pixora
          </span>
        </Link>

        <div className="ml-auto flex items-center gap-1">
          <Link
            to="/messages"
            className="relative rounded-xl p-2.5 text-slate-600 hover:bg-slate-100"
          >
            <MessageCircle className="h-5 w-5" />

            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-violet-600" />
          </Link>

          <Link
            to="/notifications"
            className="relative rounded-xl p-2.5 text-slate-600 hover:bg-slate-100"
          >
            <Bell className="h-5 w-5" />

            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-pink-500" />
          </Link>

          <Link to="/profile" className="ml-1">
            <img
              src={user?.avatar}
              alt={user?.name}
              className="h-9 w-9 rounded-full object-cover ring-2 ring-white"
            />
          </Link>
        </div>
      </div>
    </header>
  )
}

export default Header