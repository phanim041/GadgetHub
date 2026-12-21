
import React, { useState, useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { StoreContext } from './context/StoreContext'

const Register = () => {

  const store = useContext(StoreContext)
  const navigate = useNavigate()

  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()

    setError('')
    setSuccess(false)

    if (password.length < 6) {
      setError('Password must contain at least 6 characters.')
      return
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    setLoading(true)

    try {
      await store.registerUser(username, email, password)

      setSuccess(true)

      setUsername('')
      setEmail('')
      setPassword('')
      setConfirmPassword('')

      setTimeout(() => {
        navigate('/Login')
      }, 1200)

    } catch (err) {
      setError(err.message || 'Registration failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="w-full min-h-screen relative bg-cusgray pb-10 flex justify-center items-center">

      {loading && (
        <div className="w-full h-screen flex justify-center items-center absolute top-0 right-0 bg-white/20 z-10">
          <div className="w-12 h-12 border-4 border-gray-300 border-t-cusblack rounded-full animate-spin"></div>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="p-5 max-w-md w-full mx-2 bg-white flex flex-col items-center shadow-lg rounded-xl"
      >

        <h1 className="text-center text-xl font-bold text-cusblack leading-6 my-5">
          BECOME A MEMBER
        </h1>

        <p className="text-sm font-medium text-gray-400 mb-4 text-center px-6">
          Create your GadgetHub Member profile and get first access to the very
          best of gadgets, offers and community.
        </p>

        {success && (
          <div className="text-xs text-center mb-2 text-green-500">
            Your account has been registered successfully!
            Redirecting to login...
          </div>
        )}

        {error && (
          <div className="text-xs text-center mb-2 text-red-500">
            {error}
          </div>
        )}

        <input
          required
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="my-2 border rounded-sm border-gray-300 w-full px-4 py-3 text-sm"
        />

        <input
          required
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="my-2 border rounded-sm border-gray-300 w-full px-4 py-3 text-sm"
        />

        <input
          required
          minLength={6}
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="my-2 border rounded-sm border-gray-300 w-full px-4 py-3 text-sm"
        />

        <input
          required
          minLength={6}
          type="password"
          placeholder="Confirm password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="my-2 border rounded-sm border-gray-300 w-full px-4 py-3 text-sm"
        />

        <p className="text-xs text-gray-400 my-2 text-center px-6">
          By registering, you agree to GadgetHub's{' '}
          <span className="underline">Privacy Policy</span> and{' '}
          <span className="underline">Terms of Use</span>.
        </p>

        <button
          disabled={loading}
          type="submit"
          className="bg-cusblack rounded-sm w-full text-white py-2 mt-3 disabled:opacity-50"
        >
          {loading ? 'REGISTERING...' : 'JOIN US'}
        </button>

        <div className="text-xs text-gray-400 mt-5">
          Already have an account?{' '}
          <Link to="/Login" className="underline">
            Sign In
          </Link>
        </div>

      </form>
    </main>
  )
}

export default Register
