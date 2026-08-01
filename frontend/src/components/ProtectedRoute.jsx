import React from 'react'
import { Navigate } from 'react-router-dom'
import { useUser } from '../context/UserContext'

const ProtectedRoute = ({ children }) => {
    const { token, loading } = useUser()

    if (loading) {
        return (
            <div className='h-screen flex items-center justify-center bg-white'>
                <div className='text-gray-400 text-lg'>Loading...</div>
            </div>
        )
    }

    if (!token) {
        return <Navigate to='/login' replace />
    }

    return children
}

export default ProtectedRoute
