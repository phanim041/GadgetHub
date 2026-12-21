
import React from 'react'
import { Link } from 'react-router-dom'
import RemoveIcon from '@mui/icons-material/Remove'
import AddIcon from '@mui/icons-material/Add'
import { categoryStyle } from './Productdata'

const CartProduct = ({ item, onMinus, onPlus, onRemove }) => {

  const style = categoryStyle[item.category]
  const image = item.image || (style && style.image)

  const formatPrice = (price) => {
    return '₹' + Number(price).toLocaleString('en-IN')
  }

  return (
    <article className="flex flex-col md:flex-row justify-between gap-4 mb-6 border-b border-gray-100 pb-5">

      {/* LEFT PART: Product image and details */}
      <Link
        to={`/ProductDetails/${item.id}`}
        className="flex flex-1 gap-3 cursor-pointer min-w-0"
      >

        {image ? (
          <img
            className="w-28 h-28 md:w-32 md:h-32 object-cover rounded-xl"
            src={image}
            alt={item.name}
          />
        ) : (
          <div
            className={`${style ? style.bg : 'bg-gray-100'} w-28 h-28 md:w-32 md:h-32 rounded-xl flex items-center justify-center text-5xl`}
          >
            {style ? style.icon : '📦'}
          </div>
        )}

        <div className="flex flex-col text-cusblack justify-between py-2 min-w-0">

          <p className="font-medium line-clamp-2">
            {item.name}
          </p>

          <ul className="text-xs md:text-sm leading-relaxed text-gray-400">

            <li>Color: {item.color || 'N/A'}</li>

            <li>Brand: {item.brand || 'N/A'}</li>

            <li>Category: {item.category || 'N/A'}</li>

            <li>Quantity: {item.quantity}</li>

          </ul>

        </div>

      </Link>

      {/* RIGHT PART: Price and quantity buttons */}
      <div className="flex flex-row md:flex-col justify-between items-center md:items-end py-1">

        <div className="font-semibold text-cusblack text-right">
          {formatPrice(item.price * item.quantity)}
        </div>

        <div className="flex text-cusblack mt-1 md:mt-0">

          {/* Decrease quantity */}
          <button
            type="button"
            onClick={onMinus}
            disabled={item.quantity <= 1}
            aria-label="Decrease quantity"
            className="flex border border-cusblack rounded-sm p-1 hover:bg-cusblack hover:text-white disabled:opacity-40 disabled:cursor-not-allowed duration-100"
          >
            <RemoveIcon sx={{ fontSize: 16 }} />
          </button>

          {/* Quantity display */}
          <span className="flex items-center justify-center min-w-9 border-y border-cusblack text-sm">
            {item.quantity}
          </span>

          {/* Increase quantity */}
          <button
            type="button"
            onClick={onPlus}
            aria-label="Increase quantity"
            className="flex border border-cusblack rounded-sm p-1 hover:bg-cusblack hover:text-white duration-100"
          >
            <AddIcon sx={{ fontSize: 16 }} />
          </button>

          {/* Remove product */}
          <button
            type="button"
            onClick={onRemove}
            className="border border-cusblack rounded-sm p-1 hover:bg-cusblack hover:text-white duration-100 text-xs px-2 font-medium ml-2"
          >
            REMOVE
          </button>

        </div>

      </div>

    </article>
  )
}

export default CartProduct
