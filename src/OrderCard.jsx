
import React from 'react'
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag'
import { categoryStyle } from './Productdata'

const OrderCard = ({ order, total, onCancel, cancelling }) => {

  // Format order date
  const formatDate = (date) => {
    if (!date) return 'Date unavailable'

    return new Date(date).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  // Format Indian currency
  const formatPrice = (price) => {
    return Number(price).toLocaleString('en-IN')
  }

  // Dynamic status styling
  const statusStyle = {
    Placed: 'bg-green-100 text-green-700',
    Cancelled: 'bg-red-100 text-red-700',
    Delivered: 'bg-blue-100 text-blue-700',
    Processing: 'bg-yellow-100 text-yellow-700',
    Shipped: 'bg-purple-100 text-purple-700'
  }

  const currentStatus = order.status || 'Placed'

  return (
    <article className="py-4 px-4 rounded-lg shadow-lg mb-4 border border-gray-100">

      {/* TOP ROW: STORE NAME, DATE AND STATUS */}
      <div className="flex flex-wrap items-center gap-2 text-xs text-cusblack py-1">

        <ShoppingBagIcon
          sx={{ fontSize: 20 }}
          className="text-cusblack"
        />

        <p className="font-semibold">GadgetHub</p>

        <p className="text-gray-400">
          {formatDate(order.date)}
        </p>

        <div className={`py-1 px-2 flex items-center rounded-lg ${
          statusStyle[currentStatus] || 'bg-gray-100 text-gray-700'
        }`}>
          {currentStatus}
        </div>

      </div>

      {/* ORDER ID */}
      <p className="text-xs text-gray-400 mt-2 mb-3">
        Order ID: #{order.id}
      </p>

      <div className="flex flex-col my-1">

        <div className="md:flex mt-2">

          {/* LEFT PART: ORDER PRODUCTS */}
          <div className="md:w-3/4 border-b md:border-b-0 md:border-r border-gray-300 pb-3 md:pb-0">

            {order.items?.map((item) => {

              const style = categoryStyle[item.category]
              const image = style?.image

              return (
                <div
                  key={item.productId}
                  className="flex mb-3 items-center"
                >

                  {image ? (
                    <img
                      className="w-16 h-16 rounded-lg object-cover"
                      src={image}
                      alt={item.name}
                    />
                  ) : (
                    <div
                      className={`${style?.bg || 'bg-gray-100'} w-16 h-16 rounded-lg flex items-center justify-center text-3xl`}
                    >
                      {style?.icon || '📦'}
                    </div>
                  )}

                  <div className="mx-3 text-xs text-cusblack">

                    <p className="text-sm font-semibold">
                      {item.name}
                    </p>

                    <div className="flex mt-1">

                      <p className="text-cusblack mr-1">
                        {item.quantity} x
                      </p>

                      <p className="text-gray-400">
                        ₹{formatPrice(item.price)}
                      </p>

                    </div>

                    <p className="text-gray-500 mt-1">
                      Subtotal: ₹{formatPrice(item.price * item.quantity)}
                    </p>

                  </div>

                </div>
              )
            })}

          </div>

          {/* RIGHT PART: TOTAL AMOUNT */}
          <div className="md:w-1/4 mt-3 md:mt-0 text-xs text-cusblack flex md:flex-col justify-center items-center">

            <p className="text-gray-400 md:mb-1 mr-1 md:mr-0">
              Total Amount:
            </p>

            <p className="font-semibold text-base">
              ₹{formatPrice(total)}
            </p>

          </div>

        </div>

      </div>

      {/* PAYMENT METHOD */}
      <div className="border-t border-gray-100 mt-3 pt-3 flex justify-between text-xs">

        <p className="text-gray-400">
          Payment Method
        </p>

        <p className="font-medium text-cusblack">
          {order.paymentMethod || 'Cash on Delivery'}
        </p>

      </div>

      {/* CANCEL ORDER BUTTON */}
      {currentStatus === 'Placed' && (
        <div className="border-t border-gray-100 mt-3 pt-3 flex justify-end">

          <button
            type="button"
            onClick={() => onCancel(order.id)}
            disabled={cancelling}
            className="px-4 py-2 rounded-lg text-xs font-semibold bg-red-500 text-white hover:bg-red-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition"
          >
            {cancelling ? 'Cancelling...' : 'Cancel Order'}
          </button>

        </div>
      )}

      {/* CANCELLATION DATE */}
      {currentStatus === 'Cancelled' && order.cancelledAt && (
        <p className="border-t border-gray-100 mt-3 pt-3 text-xs text-gray-400">
          Cancelled on: {formatDate(order.cancelledAt)}
        </p>
      )}

    </article>
  )
}

export default OrderCard
