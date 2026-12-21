
import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined'

const Success = () => {

  const navigate = useNavigate()
  const location = useLocation()

  const order = location.state?.order

  return (
    <main className="w-full min-h-screen bg-cusgray flex items-center justify-center">

      <article className="max-w-3xl mx-auto pb-10 w-10/12 md:w-auto">

        <div className="rounded-2xl overflow-hidden bg-white shadow-lg p-6 md:p-10 flex items-center justify-center">

          <div className="flex flex-col items-center text-center text-cusblack">

            <VerifiedOutlinedIcon
              sx={{ fontSize: 112 }}
              className="text-green-400"
            />

            <h1 className="my-2 text-2xl font-semibold">
              Thanks for your order!
            </h1>

            <p className="text-sm my-2 md:w-2/3 leading-relaxed text-gray-500">
              Your order has been placed successfully. Our delivery team
              will process it shortly.
            </p>

            {order && (
              <div className="w-full bg-gray-50 rounded-xl p-5 my-4 text-left">

                <h2 className="font-semibold text-lg mb-3 text-center">
                  Order Details
                </h2>

                <div className="flex justify-between gap-4 text-sm py-2 border-b">
                  <span className="text-gray-500">Order ID</span>
                  <span className="font-medium">#{order.id}</span>
                </div>

                <div className="flex justify-between gap-4 text-sm py-2 border-b">
                  <span className="text-gray-500">Total Amount</span>
                  <span className="font-semibold">
                    ₹{Number(order.total).toLocaleString('en-IN')}
                  </span>
                </div>

                <div className="flex justify-between gap-4 text-sm py-2 border-b">
                  <span className="text-gray-500">Payment Method</span>
                  <span className="font-medium">
                    {order.paymentMethod}
                  </span>
                </div>

                <div className="flex justify-between gap-4 text-sm py-2">
                  <span className="text-gray-500">Order Status</span>
                  <span className="text-green-600 font-semibold">
                    {order.status}
                  </span>
                </div>

              </div>
            )}

            <p className="text-sm text-gray-500 my-2">
              Thank you for shopping with GadgetHub!
            </p>

            <button
              onClick={() => navigate('/Profile')}
              className="py-2 px-5 text-sm hover:bg-white hover:text-cusblack duration-200 hover:border-cusblack border rounded-lg my-2 bg-cusblack text-white"
            >
              See My Orders
            </button>

            <button
              onClick={() => navigate('/Product')}
              className="py-2 px-5 text-sm border rounded-lg my-2 hover:bg-gray-100 duration-200"
            >
              Continue Shopping
            </button>

          </div>
        </div>
      </article>
    </main>
  )
}

export default Success
