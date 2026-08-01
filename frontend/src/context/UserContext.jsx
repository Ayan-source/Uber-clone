import React, { createContext, useState, useEffect, useContext } from 'react'
import axios from 'axios'

const UserContext = createContext()

export const useUser = () => useContext(UserContext)

export const UserContextProvider = ({ children }) => {
    const [user, setUser] = useState(null)
    const [token, setToken] = useState(localStorage.getItem('token') || '')
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const storedUser = localStorage.getItem('user')
        if (storedUser) {
            setUser(JSON.parse(storedUser))
            setLoading(false)
        } else if (token) {
            fetchUser()
        } else {
            setLoading(false)
        }
    }, [])

    const fetchUser = async () => {
        try {
            const res = await axios.get('/api/auth/profile', {
                headers: { Authorization: `Bearer ${token}` }
            })
            if (res.data.success) {
                setUser(res.data.data)
                localStorage.setItem('user', JSON.stringify(res.data.data))
            }
        } catch (err) {
            console.error('Failed to fetch user:', err)
            logout()
        } finally {
            setLoading(false)
        }
    }

    const login = async (email, password) => {
        const res = await axios.post('/api/auth/login', { email, password })
        if (res.data.success) {
            const newToken = res.data.data.token
            const userData = res.data.data.user
            localStorage.setItem('token', newToken)
            localStorage.setItem('user', JSON.stringify(userData))
            setToken(newToken)
            setUser(userData)
        }
        return res.data
    }

    const signup = async (userData) => {
        const res = await axios.post('/api/auth/register', userData)
        if (res.data.success) {
            const newToken = res.data.data.token
            const user = res.data.data.user
            localStorage.setItem('token', newToken)
            localStorage.setItem('user', JSON.stringify(user))
            setToken(newToken)
            setUser(user)
        }
        return res.data
    }

    const logout = async () => {
        try {
            if (token) {
                await axios.get('/api/auth/logout', {
                    headers: { Authorization: `Bearer ${token}` }
                })
            }
        } catch (err) {
            console.error('Logout error:', err)
        } finally {
            localStorage.removeItem('token')
            localStorage.removeItem('user')
            setToken('')
            setUser(null)
        }
    }

    return (
        <UserContext.Provider value={{ user,setUser, token, loading, login, signup, logout }}>
            {children}
        </UserContext.Provider>
    )
}
