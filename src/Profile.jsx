
import React, { useContext, useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { StoreContext } from './context/StoreContext'
import ProfileCard from './ProfileCard'
import OrderCard from './OrderCard'
import CloseIcon from '@mui/icons-material/Close'
import WarningAmberRoundedIcon from '@mui/icons-material/WarningAmberRounded'

const Profile = () => {

  const store = useContext(StoreContext)

  const user = store.user
  const orders = store.orders
  const loadingOrders = store.loadingOrders

  const [cancellingOrderId, setCancellingOrderId] = useState(null)
  const [selectedOrderId, setSelectedOrderId] = useState(null)
  const [cancelError, setCancelError] = useState('')

  // Fetch logged-in user's orders
  useEffect(() => {
    if (user) {
      store.fetchOrders()
    }
  }, [user?.id])

  if (!user) {
    return <Navigate to="/Login" replace />
  }

  // Calculate order total
  const getTotal = (order) => {
    return (order.items || []).reduce((total, item) => {
      return total + Number(item.price) * Number(item.quantity)
    }, 0)
  }

  // Calculate money spent excluding cancelled orders
  const moneySpent = orders.reduce((total, order) => {
    if (order.status === 'Cancelled') return total
    return total + getTotal(order)
  }, 0)

  // OPEN CONFIRMATION OVERLAY
  const openCancelOverlay = (orderId) => {
    setCancelError('')
    setSelectedOrderId(orderId)
  }

  // CLOSE CONFIRMATION OVERLAY
  const closeCancelOverlay = () => {
    if (cancellingOrderId !== null) return
    setSelectedOrderId(null)
    setCancelError('')
  }

  // CONFIRM ORDER CANCELLATION
  const handleCancelOrder = async () => {

    if (selectedOrderId === null) return

    setCancelError('')
    setCancellingOrderId(selectedOrderId)

    try {

      await store.cancelOrder(selectedOrderId)
      setSelectedOrderId(null)

    } catch (error) {

      setCancelError(
        error.response?.data?.message ||
        error.message ||
        'Unable to cancel this order. Please try again.'
      )

    } finally {

      setCancellingOrderId(null)

    }
  }

  const selectedOrder = orders.find(
    (order) => String(order.id) === String(selectedOrderId)
  )

  return (
    <main className="w-full min-h-screen relative bg-cusgray pb-10">

      <div className="max-w-6xl mx-auto pt-5 px-5 grid grid-cols-1 md:grid-cols-4">

        {/* PROFILE CARD */}
        <aside className="col-span-1 mb-7">

          <ProfileCard
            user={user}
            orderCount={orders.length}
            moneySpent={moneySpent}
          />

        </aside>

        {/* ORDERS SECTION */}
        <section className="md:col-span-3 md:ml-10 rounded-2xl px-8 py-6 bg-white shadow-lg">

          <h1 className="mb-4 font-semibold text-lg">
            Your Orders ({orders.length})
          </h1>

          {/* ERROR MESSAGE */}
          {cancelError && selectedOrderId === null && (
            <div className="mb-4 p-3 rounded-lg bg-red-100 text-red-700 text-sm">
              {cancelError}
            </div>
          )}

          {/* LOADING */}
          {loadingOrders && (
            <p className="text-sm text-gray-400 py-5">
              Loading your orders...
            </p>
          )}

          {/* EMPTY ORDERS */}
          {!loadingOrders && orders.length === 0 && (
            <div className="text-center py-10">
              <p className="text-5xl mb-3">📦</p>
              <p className="text-sm text-gray-400">
                You have not ordered anything yet.
              </p>
            </div>
          )}

          {/* ORDER LIST */}
          {!loadingOrders && orders.length > 0 && (
            <div>
              {orders.map((order) => (
                <OrderCard
                  key={order.id}
                  order={order}
                  total={getTotal(order)}
                  onCancel={openCancelOverlay}
                  cancelling={
                    String(cancellingOrderId) === String(order.id)
                  }
                />
              ))}
            </div>
          )}

        </section>

      </div>

      {/* CUSTOM CANCELLATION OVERLAY */}
      {selectedOrderId !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={closeCancelOverlay}
        >

          <div
            className="bg-white w-full max-w-md rounded-2xl shadow-2xl p-6 relative animate-[fadeIn_0.2s_ease-out]"
            onClick={(event) => event.stopPropagation()}
          >

            {/* CLOSE BUTTON */}
            <button
              type="button"
              onClick={closeCancelOverlay}
              disabled={cancellingOrderId !== null}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 disabled:opacity-40"
            >
              <CloseIcon />
            </button>

            {/* WARNING ICON */}
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center">
                <WarningAmberRoundedIcon
                  sx={{ fontSize: 38 }}
                  className="text-red-500"
                />
              </div>
            </div>

            {/* TITLE */}
            <h2 className="text-xl font-bold text-center text-gray-800">
              Cancel Your Order?
            </h2>

            {/* DESCRIPTION */}
            <p className="text-sm text-gray-500 text-center mt-3 leading-6">
              Are you sure you want to cancel this order? This action cannot be undone.
            </p>

            {/* ORDER INFORMATION */}
            {selectedOrder && (
              <div className="bg-gray-50 rounded-xl p-4 mt-5 text-sm">

                <div className="flex justify-between mb-2">
                  <span className="text-gray-500">Order ID</span>
                  <span className="font-semibold text-gray-800">
                    #{selectedOrder.id}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-500">Order Amount</span>
                  <span className="font-semibold text-gray-800">
                    ₹{getTotal(selectedOrder).toLocaleString('en-IN')}
                  </span>
                </div>

              </div>
            )}

            {/* ERROR */}
            {cancelError && (
              <p className="text-red-600 text-xs text-center mt-4">
                {cancelError}
              </p>
            )}

            {/* ACTION BUTTONS */}
            <div className="flex flex-col sm:flex-row gap-3 mt-6">

              <button
                type="button"
                onClick={closeCancelOverlay}
                disabled={cancellingOrderId !== null}
                className="w-full py-3 rounded-lg border border-gray-300 text-gray-700 font-semibold text-sm hover:bg-gray-100 disabled:opacity-50"
              >
                Keep My Order
              </button>

              <button
                type="button"
                onClick={handleCancelOrder}
                disabled={cancellingOrderId !== null}
                className="w-full py-3 rounded-lg bg-red-500 text-white font-semibold text-sm hover:bg-red-600 disabled:bg-red-300"
              >
                {cancellingOrderId !== null
                  ? 'Cancelling...'
                  : 'Yes, Cancel Order'}
              </button>

            </div>

          </div>

        </div>
      )}

    </main>
  )
}

export default Profile
