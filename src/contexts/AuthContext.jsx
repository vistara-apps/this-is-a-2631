import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Mock user data - in production this would come from API
  const mockUsers = [
    {
      userId: '1',
      email: 'admin@clubsync.com',
      role: 'admin',
      firstName: 'John',
      lastName: 'Doe',
      clubId: '1'
    },
    {
      userId: '2',
      email: 'coach@clubsync.com',
      role: 'coach',
      firstName: 'Jane',
      lastName: 'Smith',
      clubId: '1'
    },
    {
      userId: '3',
      email: 'member@clubsync.com',
      role: 'member',
      firstName: 'Mike',
      lastName: 'Johnson',
      clubId: '1'
    }
  ]

  useEffect(() => {
    // Check for stored auth
    const storedUser = localStorage.getItem('clubsync_user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    // Mock authentication - in production this would be an API call
    const foundUser = mockUsers.find(u => u.email === email)
    if (foundUser && password === 'password') {
      setUser(foundUser)
      localStorage.setItem('clubsync_user', JSON.stringify(foundUser))
      return { success: true }
    }
    return { success: false, error: 'Invalid credentials' }
  }

  const register = async (userData) => {
    // Mock registration - in production this would be an API call
    const newUser = {
      userId: Date.now().toString(),
      ...userData,
      role: 'member',
      clubId: '1'
    }
    setUser(newUser)
    localStorage.setItem('clubsync_user', JSON.stringify(newUser))
    return { success: true }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('clubsync_user')
  }

  const value = {
    user,
    login,
    register,
    logout,
    loading
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}