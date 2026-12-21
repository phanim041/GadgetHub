
import React from 'react'
import StorageIcon from '@mui/icons-material/Storage'
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined'
import CurrencyRupeeIcon from '@mui/icons-material/CurrencyRupee'
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined'

const ProfileCard = ({ user, orderCount, moneySpent }) => {

  // Format Indian currency
  const formatPrice = (price) => {
    return Number(price || 0).toLocaleString('en-IN')
  }

  return (
    <article className="rounded-2xl p-5 bg-white shadow-lg">

      {/* PROFILE DETAILS */}
      <div className="flex flex-col items-center pb-4 border-b border-gray-300">

        {/* PROFILE AVATAR */}
        <div className="w-16 h-16 rounded-full bg-cusblack mb-3 flex items-center justify-center text-white text-2xl font-semibold">
          {user?.name?.charAt(0).toUpperCase() || 'U'}
        </div>

        <div className="text-center">

          <p className="mb-1 font-semibold text-cusblack">
            {user?.name}
          </p>

          <div className="flex items-center justify-center text-xs text-green-600 mb-2">
            <VerifiedOutlinedIcon sx={{ fontSize: 15 }} className="mr-1" />
            Verified Account
          </div>

          <p className="text-xs text-gray-400 break-all">
            {user?.email}
          </p>

        </div>

      </div>

      {/* ACCOUNT SUMMARY */}
      <div className="py-4 flex flex-col items-center">

        {/* MEMBERSHIP */}
        <div className="flex items-center mb-4 font-semibold">
          <StorageIcon
            sx={{ fontSize: 18 }}
            className="text-cusblack mr-2"
          />
          <p className="text-sm text-cusblack">
            GadgetHub Member
          </p>
        </div>

        {/* TOTAL ORDERS */}
        <div className="w-full rounded-lg bg-gray-50 p-3 text-center mb-3">

          <div className="flex items-center justify-center mb-1">
            <ShoppingBagOutlinedIcon
              sx={{ fontSize: 17 }}
              className="text-cusblack mr-1"
            />

            <p className="text-xs text-cusblack font-medium">
              Total Orders
            </p>
          </div>

          <p className="text-xl font-semibold text-cusblack">
            {orderCount}
          </p>

        </div>

        {/* MONEY SPENT */}
        <div className="w-full rounded-lg bg-gray-50 p-3 text-center">

          <div className="flex items-center justify-center mb-1">
            <CurrencyRupeeIcon
              sx={{ fontSize: 17 }}
              className="text-cusblack mr-1"
            />

            <p className="text-xs text-cusblack font-medium">
              Total Order Value
            </p>
          </div>

          <p className="text-xl font-semibold text-cusblack">
            ₹{formatPrice(moneySpent)}
          </p>

        </div>

      </div>

    </article>
  )
}

export default ProfileCard
