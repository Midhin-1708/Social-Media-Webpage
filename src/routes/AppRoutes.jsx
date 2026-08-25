import { Navigate, Route, Routes } from 'react-router-dom'
import Login from '../pages/Login'
import Signup from '../pages/Signup'
import ForgotPassword from '../pages/ForgotPassword'
import Home from '../pages/Home'
import Explore from '../pages/Explore'
import Messages from '../pages/Messages'
import Notifications from '../pages/Notifications'
import Bookmarks from '../pages/Bookmarks'
import Profile from '../pages/Profile'
import Settings from '../pages/Settings'
import ProtectedLayout from '../layouts/ProtectedLayout'

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route
        path="/forgot-password"
        element={<ForgotPassword />}
      />

      <Route element={<ProtectedLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/messages" element={<Messages />} />
        <Route
          path="/notifications"
          element={<Notifications />}
        />
        <Route
          path="/bookmarks"
          element={<Bookmarks />}
        />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
      </Route>

      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />
    </Routes>
  )
}

export default AppRoutes