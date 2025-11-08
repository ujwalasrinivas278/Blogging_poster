import { createContext, useContext, useState, useEffect } from 'react'
import axios from 'axios'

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
  const [token, setToken] = useState(localStorage.getItem('token'))

  useEffect(() => {
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
      fetchUser()
    } else {
      setLoading(false)
    }
  }, [token])

  const fetchUser = async () => {
    try {
      const res = await axios.get('/api/users/me')
      setUser(res.data)
    } catch (error) {
      console.error('Error fetching user:', error)
      logout()
    } finally {
      setLoading(false)
    }
  }

  const login = async (emailOrUsername, password) => {
    try {
      const res = await axios.post('/api/auth/login', { identifier: emailOrUsername, password })
      const { token: newToken, user: userData } = res.data
      localStorage.setItem('token', newToken)
      setToken(newToken)
      setUser(userData)
      axios.defaults.headers.common['Authorization'] = `Bearer ${newToken}`
      return { success: true }
    } catch (error) {
      let message = 'Login failed'
      if (error.response) {
        const data = error.response.data
        if (data.message) message = data.message
        else if (Array.isArray(data.errors)) message = data.errors.map(e => e.msg).join(', ')
      }
      return { success: false, message }
    }
  }

  const register = async (username, email, password) => {
    try {
      await axios.post('/api/auth/register', { username, email, password })
      return { success: true }
    } catch (error) {
      let message = 'Registration failed'
      if (error.response) {
        const data = error.response.data
        if (data.message) {
          message = data.message
        } else if (Array.isArray(data.errors)) {
          // Collect validation messages
          message = data.errors.map(e => e.msg).join(', ')
        }
      }
      return { success: false, message }
    }
  }

  const logout = () => {
    localStorage.removeItem('token')
    setToken(null)
    setUser(null)
    delete axios.defaults.headers.common['Authorization']
  }

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    isAuthenticated: !!user
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

