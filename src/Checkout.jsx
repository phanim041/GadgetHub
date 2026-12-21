
import React, { useContext, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { StoreContext } from './context/StoreContext'

const Checkout = () => {

  const store = useContext(StoreContext)
  const cart = store.cart
  const user = store.user
  const navigate = useNavigate()

  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Handle input changes
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    })
  }

  // Calculate total
  const total = cart.reduce((sum, item) => {
    return sum + Number(item.price) * item.quantity
  }, 0)

  // Format Indian currency
  const formatPrice = (price) => {
    return '₹' + Number(price).toLocaleString('en-IN')
  }

  // Place order
  const placeOrder = async (e) => {
    e.preventDefault()

    if (loading) return

    setError('')
    setLoading(true)

    try {

      // Save order through StoreContext
      const order = await store.placeOrder(form)

      // Navigate to success page
      navigate('/Success', {
        state: { order },
      })

    } catch (err) {
      console.error('Order error:', err)
      setError(err.message || 'Unable to place your order. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  // Redirect if user is not logged in
  if (!user) {
    return <Navigate to="/Login" replace />
  }

  // Empty cart
  if (cart.length === 0) {
    return (
      <main className="w-full min-h-screen bg-cusgray pb-10 flex justify-center items-center">

        <article className="rounded-xl bg-white shadow-lg p-5 mx-2 text-center text-cusblack">

          <p className="text-7xl mb-3">🛒</p>

          <p className="text-sm text-gray-400">
            Your basket is empty,
            <br />
            to start shopping click{' '}
            <Link to="/Product" className="underline">
              here
            </Link>
          </p>

        </article>

      </main>
    )
  }

  return (
    <main className="w-full min-h-screen relative bg-cusgray pb-10">

      <div className="max-w-6xl mx-auto pt-5 px-5">

        <form
          onSubmit={placeOrder}
          className="w-full grid grid-cols-1 md:grid-cols-3 gap-x-4"
        >

          {/* SHIPPING ADDRESS */}
          <section className="md:col-span-2 md:mr-5">

            <article className="rounded-xl bg-white px-5 py-5 shadow-lg">

              <h1 className="font-semibold text-lg text-cusblack mb-3">
                Shipping Address
              </h1>

              <input
                required
                type="text"
                name="fullName"
                placeholder="Full name"
                value={form.fullName}
                onChange={handleChange}
                className="my-2 border rounded-sm border-gray-300 w-full px-4 py-3 text-sm"
              />

              <input
                required
                type="tel"
                name="phone"
                placeholder="Phone number"
                pattern="[0-9]{10}"
                title="Enter a valid 10-digit phone number"
                value={form.phone}
                onChange={handleChange}
                className="my-2 border rounded-sm border-gray-300 w-full px-4 py-3 text-sm"
              />

              <input
                required
                type="text"
                name="address"
                placeholder="House number, street, area"
                value={form.address}
                onChange={handleChange}
                className="my-2 border rounded-sm border-gray-300 w-full px-4 py-3 text-sm"
              />

              <div className="grid grid-cols-2 gap-x-4">

                <input
                  required
                  type="text"
                  name="city"
                  placeholder="City"
                  value={form.city}
                  onChange={handleChange}
                  className="my-2 border rounded-sm border-gray-300 w-full px-4 py-3 text-sm"
                />

                <input
                  required
                  type="text"
                  name="pincode"
                  placeholder="Pincode"
                  pattern="[0-9]{6}"
                  title="Enter a valid 6-digit pincode"
                  value={form.pincode}
                  onChange={handleChange}
                  className="my-2 border rounded-sm border-gray-300 w-full px-4 py-3 text-sm"
                />

              </div>

            </article>

            {/* PAYMENT */}
            <article className="rounded-xl bg-white px-5 py-5 mt-5 shadow-lg">

              <h1 className="font-semibold text-lg text-cusblack mb-2">
                Payment
              </h1>

              <p className="text-sm text-gray-400">
                Cash on delivery. You pay when your order arrives.
              </p>

            </article>

          </section>

          {/* ORDER SUMMARY */}
          <aside className="mt-10 md:mt-0 col-span-1">

            <div className="rounded-xl bg-white shadow-lg py-6 px-5">

              <h1 className="font-bold text-cusblack">
                YOUR ORDER
              </h1>

              <div className="my-3 border-b border-cusblack pb-2">

                {cart.map((item) => (

                  <div
                    key={item.id}
                    className="flex justify-between items-center text-sm mb-2"
                  >

                    <p className="pr-3">
                      {item.name} x {item.quantity}
                    </p>

                    <p>
                      {formatPrice(item.price * item.quantity)}
                    </p>

                  </div>

                ))}

                <div className="flex justify-between items-center text-sm mb-1">
                  <p>TAX</p>
                  <p>FREE</p>
                </div>

              </div>

              {/* TOTAL */}
              <div className="flex justify-between items-center font-semibold">
                <p>TOTAL</p>
                <p>{formatPrice(total)}</p>
              </div>

              {/* ERROR */}
              {error && (
                <p className="text-red-500 text-xs mt-3 text-center">
                  {error}
                </p>
              )}

              {/* PLACE ORDER */}
              <button
                type="submit"
                disabled={loading}
                className="py-2 px-3 text-white w-full mt-6 rounded-lg bg-cusblack disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'PLACING ORDER...' : 'PLACE ORDER'}
              </button>

            </div>

          </aside>

        </form>

      </div>

    </main>
  )
}

export default Checkout
