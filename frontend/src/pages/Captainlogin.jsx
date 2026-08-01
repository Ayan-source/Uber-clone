import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Captainlogin = () => {
    const navigate = useNavigate()
        const [email, setEmail] = useState('')
        const [password, setPassword] = useState('')
        const [error, setError] = useState('')
        const [loading, setLoading] = useState(false)
    
        const submitHandler = async (e) => {
            e.preventDefault()
            setError('')
            setLoading(true)
            try {
                const res = await axios.post('/api/captain/login', { email, password })
                if(res.data.success){
                    setEmail('')
                    setPassword('')
                    console.log(res.data)
                    localStorage.setItem('token', res.data.data.token)
                }   
            } catch (err) {
                setError(err.response?.data?.message || 'Something went wrong. Please try again.')
            } finally {
                setLoading(false)
            }
        }
    
  return (
     <div className='p-7 h-screen flex flex-col justify-between bg-white'>
                <div>
                    <img
                        className='w-16 mb-10'
                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYQy-OIkA6In0fTvVwZADPmFFibjmszu2A0g&s"
                        alt="Uber logo"
                    />
    
                    <form onSubmit={submitHandler}>
                        <h3 className='text-xl font-semibold mb-2 text-gray-900'>What's your email</h3>
                        <input
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className='bg-gray-100 mb-6 rounded-xl px-4 py-3 border border-gray-200 w-full text-lg placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all duration-200'
                            type="email"
                            placeholder='email@example.com'
                        />
    
                        <h3 className='text-xl font-semibold mb-2 text-gray-900'>Enter Password</h3>
                        <input
                            className='bg-gray-100 mb-6 rounded-xl px-4 py-3 border border-gray-200 w-full text-lg placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all duration-200'
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            type="password"
                            placeholder='password'
                        />
    
                        {error && (
                            <div className='mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm'>
                                {error}
                            </div>
                        )}
    
                        <button
                            disabled={loading}
                            className='bg-black text-white font-semibold mb-3 rounded-xl px-4 py-3 w-full text-lg hover:bg-gray-800 active:scale-[0.98] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed'
                        >
                            {loading ? 'Logging in...' : 'Login'}
                        </button>
                    </form>
    
                    <p className='text-center mt-4 text-gray-600'>
                        New here?{' '}
                        <Link to='/captain-signup' className='text-blue-600 hover:underline font-medium'>
                            Register as Captain
                        </Link>
                    </p>
                </div>
    
                <div>
                    <Link
                        to='/login'
                        className='bg-[#10b461] flex items-center justify-center text-white font-semibold mb-5 rounded-xl px-4 py-3 w-full text-lg hover:bg-[#0e9a54] active:scale-[0.98] transition-all duration-200'
                    >
                        Sign in as User
                    </Link>
                </div>
            </div>
  )
}

export default Captainlogin