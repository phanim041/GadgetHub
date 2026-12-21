
import React, { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { StoreContext } from './context/StoreContext'
import CartProduct from './CartProduct'
import LocalOfferOutlinedIcon from '@mui/icons-material/LocalOfferOutlined'
import LockOutlinedIcon from '@mui/icons-material/LockOutlined'

const Cart = () => {

  const store = useContext(StoreContext)
  const cart = store.cart
  const navigate = useNavigate()

  // Total quantity of all products
  const cartCount = cart.reduce((total, item) => {
    return total + item.quantity
  }, 0)

  // Calculate subtotal
  const subtotal = cart.reduce((total, item) => {
    return total + item.price * item.quantity
  }, 0)

  // Format price in Indian currency
  const formatPrice = (price) => {
    return '₹' + price.toLocaleString('en-IN')
  }

  // Checkout authentication
  const handleCheckout = () => {
    if (!store.user) {
      navigate('/Login')
      return
    }

    navigate('/Checkout')
  }

  return (
    <main className="w-full min-h-screen relative bg-cusgray pb-10">

      <div className="max-w-6xl mx-auto pt-5 px-5">

        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-x-4">

          {/* LEFT SIDE: Cart products */}
          <section className="md:col-span-2 md:mr-5">

            {/* Free shipping banner */}
            <article className="shadow-lg rounded-xl bg-cusblack text-white px-5 py-3">

              <h1 className="font-semibold text-lg md:text-xl mb-1">
                GET FREE SHIPPING WITH MEMBER+ ON EVERY ORDER
              </h1>

              <p className="text-xs mb-1 text-gray-100">
                Non member receive free-shipping for purchases ₹10,000 or more
              </p>

            </article>

            {/* Cart products container */}
            <article className="rounded-xl bg-white px-5 pt-5 mt-5 shadow-lg overflow-hidden">

              <p>Your Basket ({cartCount})</p>

              <div className="pt-5 pb-2">

                {/* Empty cart */}
                {cart.length === 0 && (
                  <div className="text-gray-400 text-sm mb-10">

                    <p className="text-center text-7xl mb-3">
                      🛒
                    </p>

                    <p className="text-center">
                      Your basket is empty,
                      <br />
                      to start shopping click{' '}
                      <Link to="/Product" className="underline">
                        here
                      </Link>
                    </p>

                  </div>
                )}

                {/* Display cart products */}
                {cart.map((item) => (
                  <CartProduct
                    key={item.id}
                    item={item}
                    onMinus={() => store.decreaseQuantity(item.id)}
                    onPlus={() => store.increaseQuantity(item.id)}
                    onRemove={() => store.removeFromCart(item.id)}
                  />
                ))}

              </div>

            </article>

          </section>

          {/* RIGHT SIDE: Order summary */}
          <aside className="mt-10 md:mt-0 col-span-1">

            <div className="rounded-xl bg-white shadow-lg py-6 px-5">

              <h1 className="font-bold text-cusblack">
                SUMMARY
              </h1>

              {/* Promo code */}
              <div className="px-4 py-3 text-xs font-medium flex items-center text-gray-400 border border-gray-200 rounded-md my-4">

                <LocalOfferOutlinedIcon fontSize="small" className="mr-3" />

                DO YOU HAVE PROMO CODE?

              </div>

              {/* Subtotal */}
              <div className="text-sm pt-1 font-semibold pb-2 border-b border-cusblack flex justify-between items-center">

                <p>SUBTOTAL</p>

                <p>{formatPrice(subtotal)}</p>

              </div>

              {/* Product prices and tax */}
              <div className="my-3 border-b border-cusblack pb-2">

                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between items-center text-sm mb-1"
                  >

                    <p className="pr-3">
                      {item.name} × {item.quantity}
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

              {/* Total */}
              <div className="flex justify-between items-center font-semibold">

                <p>TOTAL</p>

                <p>{formatPrice(subtotal)}</p>

              </div>

              {/* Checkout button */}
              <button
                disabled={cart.length === 0}
                onClick={handleCheckout}
                className="py-2 px-3 disabled:cursor-not-allowed disabled:opacity-50 text-white w-full mt-6 rounded-lg bg-cusblack"
              >

                <span className="flex justify-center items-center">

                  CHECKOUT

                  <LockOutlinedIcon
                    sx={{ fontSize: 16 }}
                    className="ml-2"
                  />

                </span>

              </button>

            </div>

          </aside>

        </div>

      </div>

    </main>
  )
}

export default Cart
