import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useUser } from '../context/UserContext'

const Usersignup = () => {
    const navigate = useNavigate()
    const { signup } = useUser()
    const [firstname, setFirstname] = useState('')
    const [lastname, setLastname] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [errors, setErrors] = useState([])
    const [loading, setLoading] = useState(false)

    const submitHandler = async (e) => {
        e.preventDefault()
        setErrors([])
        setLoading(true)
        try {
            await signup({
                name: { firstname, lastname },
                email,
                password
            })
            navigate('/')
        } catch (err) {
            const data = err.response?.data
            if (data?.errors?.length) {
                setErrors(data.errors)
            } else {
                setErrors([data?.message || 'Something went wrong. Please try again.'])
            }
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
                    <h3 className='text-xl font-semibold mb-2 text-gray-900'>What's your name</h3>
                    <div className='flex gap-4 mb-6'>
                        <input
                            required
                            value={firstname}
                            onChange={(e) => setFirstname(e.target.value)}
                            className='bg-gray-100 rounded-xl px-4 py-3 border border-gray-200 w-full text-lg placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all duration-200'
                            type="text"
                            placeholder='First name'
                        />
                        <input
                            value={lastname}
                            onChange={(e) => setLastname(e.target.value)}
                            className='bg-gray-100 rounded-xl px-4 py-3 border border-gray-200 w-full text-lg placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all duration-200'
                            type="text"
                            placeholder='Last name'
                        />
                    </div>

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

                    {errors.length > 0 && (
                        <div className='mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm'>
                            {errors.map((err, i) => (
                                <p key={i}>{err}</p>
                            ))}
                        </div>
                    )}

                    <button
                        disabled={loading}
                        className='bg-black text-white font-semibold mb-3 rounded-xl px-4 py-3 w-full text-lg hover:bg-gray-800 active:scale-[0.98] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed'
                    >
                        {loading ? 'Creating account...' : 'Create Account'}
                    </button>
                </form>

                <p className='text-center mt-4 text-gray-600'>
                    Already have an account?{' '}
                    <Link to='/login' className='text-blue-600 hover:underline font-medium'>
                        Login here
                    </Link>
                </p>
            </div>

            <div>
                <Link
                    to='/captain-signup'
                    className='bg-[#10b461] flex items-center justify-center text-white font-semibold mb-5 rounded-xl px-4 py-3 w-full text-lg hover:bg-[#0e9a54] active:scale-[0.98] transition-all duration-200'
                >
                    Register as Captain
                </Link>
            </div>
        </div>
    )
}

export default Usersignup
