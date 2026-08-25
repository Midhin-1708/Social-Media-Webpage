import { createContext, useEffect, useState } from 'react'

export const AuthContext = createContext(null)

const defaultUser = {
  id: 999,
  name: 'Midhin M',
  username: 'midhin',
  email: 'midhin@example.com',
  avatar: 'https://i.pravatar.cc/150?img=68',
  bio: 'Welcome to my Pixora profile ✨',
  followers: 1280,
  following: 342,
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem('pixora_user')

    return storedUser ? JSON.parse(storedUser) : null
  })

  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    setIsLoading(false)
  }, [])

  // Anyone can login with any input
  const login = (email, password) => {
    const loggedUser = {
      ...defaultUser,
      email: email || defaultUser.email,
    }

    setUser(loggedUser)
    localStorage.setItem('pixora_user', JSON.stringify(loggedUser))

    return {
      success: true,
    }
  }

  // Anyone can signup with any input
  const signup = (name, username, email, password) => {
    const newUser = {
      ...defaultUser,
      name: name || defaultUser.name,
      username: username || defaultUser.username,
      email: email || defaultUser.email,
    }

    setUser(newUser)
    localStorage.setItem('pixora_user', JSON.stringify(newUser))

    return {
      success: true,
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('pixora_user')
  }

  const updateUser = (updates) => {
    const updatedUser = {
      ...user,
      ...updates,
    }

    setUser(updatedUser)
    localStorage.setItem('pixora_user', JSON.stringify(updatedUser))
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: Boolean(user),
        login,
        signup,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}