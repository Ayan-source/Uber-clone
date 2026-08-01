import React, { createContext, useState, useEffect, useContext } from 'react'
import axios from 'axios'

const CaptainContext = createContext()

export const useCaptain = () => useContext(CaptainContext)

export const CaptainContextProvider = ({ children }) => {
    const [captain, setCaptain] = useState(null)
    const [token, setToken] = useState(localStorage.getItem('captainToken') || '')
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const storedCaptain = localStorage.getItem('captain')
        if (storedCaptain) {
            setCaptain(JSON.parse(storedCaptain))
            setLoading(false)
        } else if (token) {
            fetchCaptain()
        } else {
            setLoading(false)
        }
    }, [])

    const fetchCaptain = async () => {
        try {
            const res = await axios.get('/api/captain/profile', {
                headers: { Authorization: `Bearer ${token}` }
            })
            if (res.data.success) {
                setCaptain(res.data.data)
                localStorage.setItem('captain', JSON.stringify(res.data.data))
            }
        } catch (err) {
            console.error('Failed to fetch captain:', err)
            logout()
        } finally {
            setLoading(false)
        }
    }

    const login = async (email, password) => {
        const res = await axios.post('/api/captain/login', { email, password })
        if (res.data.success) {
            const newToken = res.data.data.token
            const captainData = res.data.data.captain
            localStorage.setItem('captainToken', newToken)
            localStorage.setItem('captain', JSON.stringify(captainData))
            setToken(newToken)
            setCaptain(captainData)
        }
        return res.data
    }

    const signup = async (captainData) => {
        const res = await axios.post('/api/captain/register', captainData)
        if (res.data.success) {
            const newToken = res.data.data.token
            const captain = res.data.data.captain
            localStorage.setItem('captainToken', newToken)
            localStorage.setItem('captain', JSON.stringify(captain))
            setToken(newToken)
            setCaptain(captain)
        }
        return res.data
    }

    const logout = async () => {
        try {
            if (token) {
                await axios.get('/api/captain/logout', {
                    headers: { Authorization: `Bearer ${token}` }
                })
            }
        } catch (err) {
            console.error('Captain logout error:', err)
        } finally {
            localStorage.removeItem('captainToken')
            localStorage.removeItem('captain')
            setToken('')
            setCaptain(null)
        }
    }

    const updateStatus = async (status) => {
        const res = await axios.put('/api/captain/status', { status }, {
            headers: { Authorization: `Bearer ${token}` }
        })
        if (res.data.success) {
            const updatedCaptain = res.data.data
            setCaptain(updatedCaptain)
            localStorage.setItem('captain', JSON.stringify(updatedCaptain))
        }
        return res.data
    }

    const updateLocation = async (ltd, lng) => {
        const res = await axios.put('/api/captain/location', { ltd, lng }, {
            headers: { Authorization: `Bearer ${token}` }
        })
        if (res.data.success) {
            const updatedCaptain = res.data.data
            setCaptain(updatedCaptain)
            localStorage.setItem('captain', JSON.stringify(updatedCaptain))
        }
        return res.data
    }

    return (
        <CaptainContext.Provider value={{ captain, setCaptain, token, loading, login, signup, logout, updateStatus, updateLocation }}>
            {children}
        </CaptainContext.Provider>
    )
}
