
import React from 'react'

import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'
import FavoriteIcon from '@mui/icons-material/Favorite'

import { categoryStyle } from './Productdata'

const ProductCard = ({ item, isLiked, onLike }) => {

  let style = categoryStyle[item.category]
  let image = item.image || (style && style.image)

  return (

    <div className="rounded-xl cursor-pointer">

      {/* PRODUCT IMAGE */}
      <div className="overflow-hidden rounded-xl relative group">

        {image ? (

          <img
            src={image}
            alt={item.name}
            loading="lazy"
            className="rounded-xl w-full aspect-square object-cover bg-[#F2F5F6]"
          />

        ) : (

          <div
            className={`${style ? style.bg : 'bg-gray-100'} rounded-xl w-full aspect-square flex items-center justify-center text-6xl`}
          >
            {style ? style.icon : '📦'}
          </div>

        )}

        {/* HOVER OVERLAY - ONLY ON MOUSE HOVER */}
        <div className="hidden absolute inset-0 rounded-xl bg-gray-500/30 backdrop-blur-sm group-hover:flex justify-center items-center z-10">

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onLike()
            }}
            aria-label={isLiked ? 'Remove from wishlist' : 'Add to wishlist'}
            className="p-2 bg-white hover:bg-gray-100 rounded-lg"
          >

            {isLiked ? (

              <FavoriteIcon className="w-6 h-6 text-red-500" />

            ) : (

              <FavoriteBorderIcon className="w-6 h-6 text-[#383838]" />

            )}

          </button>

        </div>

      </div>

      {/* PRODUCT DETAILS */}
      <div className="px-2 py-2">

        <p className="text-sm line-clamp-1">
          {item.name}
        </p>

        <p className="text-xs my-2 text-gray-400">
          {item.color}
        </p>

        <p className="text-sm font-semibold text-[#383838]">
          ₹{item.price.toLocaleString('en-IN')}
        </p>

      </div>

    </div>

  )

}

export default ProductCard
