import { createContext, useContext, useState, useEffect } from 'react'
import api from '../services/api.js'

const AuthContext = createContext(null)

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
    const [error, setError] = useState(null)

    useEffect(() => {
        checkAuth()
    }, [])

    const checkAuth = async () => {
        try {
            const token = localStorage.getItem('token')
            if (token) {
                api.defaults.headers.common['Authorization'] = `Bearer ${token}`
                const response = await api.get('/auth/me')
                setUser(response.data.user)
            }
        } catch (err) {
            localStorage.removeItem('token')
            delete api.defaults.headers.common['Authorization']
        } finally {
            setLoading(false)
        }
    }

    const login = async (email, password) => {
        try {
            setError(null)
            const response = await api.post('/auth/login', { email, password })
            const { token, user } = response.data
            localStorage.setItem('token', token)
            api.defaults.headers.common['Authorization'] = `Bearer ${token}`
            setUser(user)
            return { success: true, user }
        } catch (err) {
            const message = err.response?.data?.message || 'Login failed'
            setError(message)
            return { success: false, error: message }
        }
    }

    const register = async (userData) => {
        try {
            setError(null)
            const response = await api.post('/auth/register', userData)
            return { success: true, data: response.data }
        } catch (err) {
            const message = err.response?.data?.message || 'Registration failed'
            setError(message)
            return { success: false, error: message }
        }
    }

    const verifyOTP = async (email, otp) => {
        try {
            setError(null)
            const response = await api.post('/auth/verify-otp', { email, otp })
            const { token, user } = response.data
            localStorage.setItem('token', token)
            api.defaults.headers.common['Authorization'] = `Bearer ${token}`
            setUser(user)
            return { success: true }
        } catch (err) {
            const message = err.response?.data?.message || 'OTP verification failed'
            setError(message)
            return { success: false, error: message }
        }
    }

    const logout = () => {
        localStorage.removeItem('token')
        delete api.defaults.headers.common['Authorization']
        setUser(null)
    }

    const updateProfile = async (profileData) => {
        try {
            const response = await api.put('/auth/profile', profileData)
            setUser(response.data.user)
            return { success: true }
        } catch (err) {
            const message = err.response?.data?.message || 'Profile update failed'
            return { success: false, error: message }
        }
    }

    const value = {
        user,
        loading,
        error,
        login,
        register,
        verifyOTP,
        logout,
        updateProfile,
        setError
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthContext
