import {
  Bell,
  ChevronRight,
  Globe,
  HelpCircle,
  Info,
  Lock,
  LogOut,
  Moon,
  Shield,
  Smartphone,
  Trash2,
  UserRound,
  Volume2,
} from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import useAuth from '../hooks/useAuth'

const Settings = () => {
  const { user, logout } = useAuth()

  const [privateAccount, setPrivateAccount] =
    useState(false)

  const [notifications, setNotifications] =
    useState(true)

  const [activityStatus, setActivityStatus] =
    useState(true)

  const [sound, setSound] = useState(true)

  const [darkMode, setDarkMode] = useState(false)

  const [twoFactor, setTwoFactor] = useState(false)

  const [showDeleteModal, setShowDeleteModal] =
    useState(false)

  const Toggle = ({ enabled, onChange }) => {
    return (
      <button
        type="button"
        onClick={() => onChange(!enabled)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition ${
          enabled ? 'bg-violet-600' : 'bg-slate-200'
        }`}
      >
        <span
          className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow-sm transition ${
            enabled ? 'left-6' : 'left-1'
          }`}
        />
      </button>
    )
  }

  const SettingRow = ({
    icon: Icon,
    title,
    description,
    children,
    danger = false,
  }) => {
    return (
      <div className="flex items-center gap-4 px-5 py-5 sm:px-6">
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
            danger
              ? 'bg-red-50 text-red-500'
              : 'bg-slate-50 text-slate-600'
          }`}
        >
          <Icon className="h-5 w-5" />
        </div>

        <div className="min-w-0 flex-1">
          <p
            className={`text-sm font-semibold ${
              danger
                ? 'text-red-600'
                : 'text-slate-900'
            }`}
          >
            {title}
          </p>

          <p className="mt-1 text-xs leading-5 text-slate-400 sm:text-sm">
            {description}
          </p>
        </div>

        {children}
      </div>
    )
  }

  return (
    <div className="w-full px-3 py-5 sm:px-5 lg:px-8">
      <div className="mx-auto w-full max-w-5xl">
        <div className="mb-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">
              <Shield className="h-5 w-5" />
            </div>

            <div>
              <h1
                className="text-2xl font-bold text-slate-900 sm:text-3xl"
                style={{
                  fontFamily: 'Poppins, sans-serif',
                }}
              >
                Settings
              </h1>

              <p className="mt-1 text-sm text-slate-500">
                Manage your Pixora account and preferences.
              </p>
            </div>
          </div>
        </div>

        <div className="grid w-full gap-5 lg:grid-cols-[280px_minmax(0,1fr)]">
          <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
            <div className="flex items-center gap-3 rounded-xl bg-violet-50 p-3">
              <img
                src={user?.avatar}
                alt={user?.name}
                className="h-11 w-11 rounded-full object-cover"
              />

              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-slate-900">
                  {user?.name || 'Pixora User'}
                </p>

                <p className="truncate text-xs text-slate-500">
                  @{user?.username || 'pixorauser'}
                </p>
              </div>
            </div>

            <nav className="mt-3 space-y-1">
              <a
                href="#account"
                className="flex items-center gap-3 rounded-xl bg-violet-50 px-3 py-2.5 text-sm font-semibold text-violet-600"
              >
                <UserRound className="h-4 w-4" />
                Account
              </a>

              <a
                href="#privacy"
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-500 transition hover:bg-slate-50 hover:text-slate-900"
              >
                <Lock className="h-4 w-4" />
                Privacy
              </a>

              <a
                href="#notifications"
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-500 transition hover:bg-slate-50 hover:text-slate-900"
              >
                <Bell className="h-4 w-4" />
                Notifications
              </a>

              <a
                href="#security"
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-500 transition hover:bg-slate-50 hover:text-slate-900"
              >
                <Shield className="h-4 w-4" />
                Security
              </a>
            </nav>

            <div className="mt-4 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={logout}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-red-500 transition hover:bg-red-50"
              >
                <LogOut className="h-4 w-4" />
                Log out
              </button>
            </div>
          </aside>

          <div className="min-w-0 space-y-5">
            <section
              id="account"
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="border-b border-slate-100 px-5 py-5 sm:px-6">
                <h2 className="font-bold text-slate-900">
                  Account
                </h2>

                <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                  Manage your personal account preferences.
                </p>
              </div>

              <SettingRow
                icon={UserRound}
                title="Edit profile"
                description="Update your name, username, bio and profile photo."
              >
                <Link
                  to="/profile"
                  className="flex shrink-0 items-center gap-1 rounded-xl bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-violet-50 hover:text-violet-600"
                >
                  Edit
                  <ChevronRight className="h-3.5 w-3.5" />
                </Link>
              </SettingRow>

              <SettingRow
                icon={Globe}
                title="Language"
                description="Choose the language you want to use on Pixora."
              >
                <select className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 outline-none focus:border-violet-400">
                  <option>English</option>
                  <option>Tamil</option>
                </select>
              </SettingRow>
            </section>

            <section
              id="privacy"
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="border-b border-slate-100 px-5 py-5 sm:px-6">
                <h2 className="font-bold text-slate-900">
                  Privacy
                </h2>

                <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                  Control how other people interact with
                  your account.
                </p>
              </div>

              <SettingRow
                icon={Lock}
                title="Private account"
                description="Only approved followers can see your posts."
              >
                <Toggle
                  enabled={privateAccount}
                  onChange={setPrivateAccount}
                />
              </SettingRow>

              <SettingRow
                icon={Smartphone}
                title="Activity status"
                description="Allow people to see when you're active on Pixora."
              >
                <Toggle
                  enabled={activityStatus}
                  onChange={setActivityStatus}
                />
              </SettingRow>
            </section>

            <section
              id="notifications"
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="border-b border-slate-100 px-5 py-5 sm:px-6">
                <h2 className="font-bold text-slate-900">
                  Notifications
                </h2>

                <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                  Choose which notifications you want to
                  receive.
                </p>
              </div>

              <SettingRow
                icon={Bell}
                title="Push notifications"
                description="Receive notifications about likes, comments and followers."
              >
                <Toggle
                  enabled={notifications}
                  onChange={setNotifications}
                />
              </SettingRow>

              <SettingRow
                icon={Volume2}
                title="Notification sounds"
                description="Play a sound when you receive a new notification."
              >
                <Toggle
                  enabled={sound}
                  onChange={setSound}
                />
              </SettingRow>
            </section>

            <section
              id="security"
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="border-b border-slate-100 px-5 py-5 sm:px-6">
                <h2 className="font-bold text-slate-900">
                  Security
                </h2>

                <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                  Protect your account and login information.
                </p>
              </div>

              <SettingRow
                icon={Lock}
                title="Change password"
                description="Create a new password for your Pixora account."
              >
                <button
                  type="button"
                  className="flex shrink-0 items-center gap-1 rounded-xl bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-violet-50 hover:text-violet-600"
                >
                  Change
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </SettingRow>

              <SettingRow
                icon={Shield}
                title="Two-factor authentication"
                description="Add an extra layer of security to your account."
              >
                <Toggle
                  enabled={twoFactor}
                  onChange={setTwoFactor}
                />
              </SettingRow>
            </section>

            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-100 px-5 py-5 sm:px-6">
                <h2 className="font-bold text-slate-900">
                  Preferences
                </h2>

                <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                  Customize your Pixora experience.
                </p>
              </div>

              <SettingRow
                icon={Moon}
                title="Dark mode"
                description="Switch between light and dark appearance."
              >
                <Toggle
                  enabled={darkMode}
                  onChange={setDarkMode}
                />
              </SettingRow>

              <SettingRow
                icon={HelpCircle}
                title="Help & support"
                description="Get help with your Pixora account."
              >
                <button
                  type="button"
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-600 transition hover:bg-violet-50 hover:text-violet-600"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </SettingRow>

              <SettingRow
                icon={Info}
                title="About Pixora"
                description="Learn more about Pixora and our community."
              >
                <button
                  type="button"
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-600 transition hover:bg-violet-50 hover:text-violet-600"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </SettingRow>
            </section>

            <section className="overflow-hidden rounded-2xl border border-red-100 bg-white shadow-sm">
              <SettingRow
                icon={Trash2}
                title="Delete account"
                description="Permanently delete your Pixora account and all your data."
                danger
              >
                <button
                  type="button"
                  onClick={() =>
                    setShowDeleteModal(true)
                  }
                  className="shrink-0 rounded-xl bg-red-50 px-3 py-2 text-xs font-semibold text-red-500 transition hover:bg-red-100"
                >
                  Delete
                </button>
              </SettingRow>
            </section>

            <p className="py-4 text-center text-xs text-slate-400">
              Pixora · Version 1.0.0
            </p>
          </div>
        </div>
      </div>

      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 px-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-500">
              <Trash2 className="h-5 w-5" />
            </div>

            <h2 className="mt-5 text-xl font-bold text-slate-900">
              Delete your account?
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              This action cannot be undone. Your profile,
              posts, comments and other Pixora data will be
              permanently removed.
            </p>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() =>
                  setShowDeleteModal(false)
                }
                className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowDeleteModal(false)
                }}
                className="flex-1 rounded-xl bg-red-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-600"
              >
                Delete account
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Settings