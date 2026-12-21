import React from 'react'
import { Link } from 'react-router-dom'
import { categoryStyle } from './Productdata'

// one product box in the wishlist
// item = the product, onRemove = what to do when Remove is clicked
const WishProduct = ({ item, onRemove }) => {

  let style = categoryStyle[item.category]
  let image = item.image || (style && style.image)

  return (
    <article className="mb-4 overflow-hidden">

      {/* PRODUCT IMAGE */}
      {image ? (
        <img
          className="h-28 rounded-lg object-cover w-full"
          src={image}
          alt={item.name}
        />
      ) : (
        <div
          className={`${style ? style.bg : 'bg-gray-100'} h-28 rounded-lg w-full flex items-center justify-center text-5xl`}
        >
          {style ? style.icon : '📦'}
        </div>
      )}

      {/* NAME, PRICE AND BUTTONS */}
      <div className="px-2 py-1 text-cusblack">

        <p className="text-sm line-clamp-1">{item.name}</p>

        <p className="text-xs my-1.5">
          ₹{item.price.toLocaleString('en-IN')}
        </p>

        <Link to={`/ProductDetails/${item.id}`}>
          <button className="text-white bg-cusblack border border-cusblack py-1 text-xs w-full rounded-lg">
            View product
          </button>
        </Link>

        <button
          onClick={onRemove}
          className="text-cusblack mt-1.5 bg-white border border-cusblack py-1 text-xs w-full rounded-lg"
        >
          Remove
        </button>

      </div>

    </article>
  )
}

export default WishProduct