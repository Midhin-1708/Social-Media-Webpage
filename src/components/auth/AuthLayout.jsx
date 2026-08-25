import { Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'

const AuthLayout = ({ children, title, subtitle }) => {
  return (
    <div className="min-h-screen w-full overflow-hidden bg-slate-50">
      <div className="grid min-h-screen w-full lg:grid-cols-2">
        <div className="relative hidden overflow-hidden bg-gradient-to-br from-violet-700 via-fuchsia-600 to-orange-400 lg:flex">
          <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-white/10 blur-3xl" />

          <div className="relative z-10 flex w-full flex-col justify-between p-12 xl:p-16">
            <Link to="/" className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/20 backdrop-blur">
                <Sparkles className="h-6 w-6 text-white" />
              </div>

              <span
                className="text-2xl font-extrabold text-white"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                Pixora
              </span>
            </Link>

            <div className="max-w-lg">
              <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-white/70">
                Your social space
              </p>

              <h1
                className="text-5xl font-extrabold leading-tight text-white xl:text-6xl"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                Capture moments.
                <br />
                Share stories.
                <br />
                Be yourself.
              </h1>

              <p className="mt-6 max-w-md text-base leading-7 text-white/80">
                Connect with people, discover inspiring content, and share
                the moments that matter to you.
              </p>

              <div className="mt-8 flex items-center gap-4">
                <div className="flex -space-x-3">
                  {[
                    'https://i.pravatar.cc/100?img=12',
                    'https://i.pravatar.cc/100?img=32',
                    'https://i.pravatar.cc/100?img=44',
                    'https://i.pravatar.cc/100?img=53',
                  ].map((avatar, index) => (
                    <img
                      key={avatar}
                      src={avatar}
                      alt={`User ${index + 1}`}
                      className="h-10 w-10 rounded-full border-2 border-white/40 object-cover"
                    />
                  ))}
                </div>

                <p className="text-sm font-medium text-white/80">
                  Join thousands of creators
                </p>
              </div>
            </div>

            <p className="text-sm text-white/60">
              © 2026 Pixora. Capture. Share. Connect.
            </p>
          </div>
        </div>

        <div className="flex min-h-screen w-full items-center justify-center overflow-y-auto px-5 py-10 sm:px-8">
          <div className="w-full max-w-md">
            <Link
              to="/"
              className="mb-10 flex items-center justify-center gap-2 lg:hidden"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 via-fuchsia-500 to-orange-400">
                <Sparkles className="h-5 w-5 text-white" />
              </div>

              <span
                className="text-2xl font-extrabold text-slate-900"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                Pixora
              </span>
            </Link>

            <div className="mb-8">
              <h2
                className="text-3xl font-extrabold tracking-tight text-slate-900"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                {title}
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                {subtitle}
              </p>
            </div>

            {children}
          </div>
        </div>
      </div>
    </div>
  )
}

export default AuthLayout