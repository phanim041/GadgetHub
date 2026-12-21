
import React, { useState, useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { StoreContext } from './context/StoreContext'

const Login = () => {

  const navigate = useNavigate()
  const store = useContext(StoreContext)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()

    setError('')
    setLoading(true)

    try {
      await store.loginUser(email, password)

      navigate('/Profile')
    } catch (err) {
      setError(err.message || 'Login failed. Please try again.')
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

      <article className="p-5 max-w-md bg-white flex flex-col items-center shadow-lg rounded-xl mx-2">

        <Link to="/Product">
          <div className="w-20 h-20 rounded-full bg-cusblack text-white flex justify-center items-center text-4xl cursor-pointer">
            🎧
          </div>
        </Link>

        <h1 className="text-center text-xl font-bold text-cusblack leading-6 my-5">
          YOUR ACCOUNT FOR
          <br />
          EVERYTHING
        </h1>

        <form onSubmit={handleSubmit} className="w-full">

          {error && (
            <div className="text-xs text-center text-red-500 mb-2">
              {error}
            </div>
          )}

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
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="my-2 border rounded-sm border-gray-300 w-full px-4 py-3 text-sm"
          />

          <p className="text-xs text-gray-400 my-2 text-center px-6">
            By logging in, you agree to GadgetHub's{' '}
            <span className="underline">Privacy Policy</span> and{' '}
            <span className="underline">Terms of Use</span>.
          </p>

          <button
            disabled={loading}
            type="submit"
            className="bg-cusblack rounded-sm w-full text-white py-2 mt-3 disabled:opacity-50"
          >
            {loading ? 'SIGNING IN...' : 'SIGN IN'}
          </button>

        </form>

        <div className="text-xs text-gray-400 mt-5">
          Not a member?{' '}
          <Link to="/Register" className="underline">
            Join Us
          </Link>
        </div>

      </article>
    </main>
  )
}

export default Login
