
import React, { useContext, useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { StoreContext } from './context/StoreContext'
import ProductCard from './Productcard'
import { getProducts } from './api/productAPI'
import { categoryStyle } from './Productdata'

import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew'
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'
import FavoriteIcon from '@mui/icons-material/Favorite'

const ProductDetails = () => {

  let { id } = useParams()
  let store = useContext(StoreContext)
  let [selectedImage, setSelectedImage] = useState(0)

  // FastAPI product data
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Fetch products from FastAPI
  useEffect(() => {

    const fetchProducts = async () => {

      try {

        const data = await getProducts()
        setProducts(data)

      } catch (err) {

        console.error('Product API Error:', err)
        setError('Unable to load products')

      } finally {

        setLoading(false)

      }

    }

    fetchProducts()

  }, [])

  // when a different product is opened: show its first picture and go to the top of the page
  useEffect(() => {
    setSelectedImage(0)
    window.scrollTo(0, 0)
  }, [id])

  // find the product that matches the number in the web address
  let item = products.find((product) => product.id === Number(id))

  // Loading state
  if (loading) {
    return (
      <main className="bg-cusgray min-h-screen flex justify-center items-center">
        <p className="text-cusblack">Loading...</p>
      </main>
    )
  }

  // API error state
  if (error) {
    return (
      <main className="bg-cusgray min-h-screen flex flex-col justify-center items-center">
        <h1 className="text-xl text-cusblack font-semibold">{error}</h1>
        <Link
          to="/Product"
          className="mt-4 bg-cusblack text-white px-6 py-2 rounded-lg"
        >
          Back to products
        </Link>
      </main>
    )
  }

  // if there is no such product
  if (!item) {
    return (
      <main className="bg-cusgray min-h-screen flex flex-col justify-center items-center">
        <h1 className="text-xl text-cusblack font-semibold">Product not found</h1>
        <Link
          to="/Product"
          className="mt-4 bg-cusblack text-white px-6 py-2 rounded-lg"
        >
          Back to products
        </Link>
      </main>
    )
  }

  let style = categoryStyle[item.category]

  // list of pictures for this product
  let images = []
  if (item.images) {
    images = item.images
  } else if (item.image) {
    images = [item.image]
  } else if (style && style.image) {
    images = [style.image]
  }

  // is this product in the wishlist?
  let isLiked = store.wishlist.some((product) => product.id === item.id)

  // how many are left in the shop
  let stockText = 'In stock'
  let stockColor = 'text-green-600'
  if (item.stock === 0) {
    stockText = 'Out of stock'
    stockColor = 'text-red-500'
  } else if (item.stock < 10) {
    stockText = `Only ${item.stock} left`
    stockColor = 'text-orange-500'
  }

  // up to 4 other products from the same category
  let related = products
    .filter((product) => product.category === item.category && product.id !== item.id)
    .slice(0, 4)

  return (
    <main className="bg-cusgray min-h-screen pb-10">
      <div className="max-w-4xl mx-auto pt-1">

        {/* TOP ROW: back button and title */}
        <section className="flex justify-between items-center py-4 px-1 mb-4">
          <Link to="/Product">
            <div className="w-9 h-9 shadow-lg bg-white text-cusblack hover:bg-cusblack hover:text-white duration-200 cursor-pointer rounded-full flex justify-center items-center">
              <ArrowBackIosNewIcon sx={{ fontSize: 16 }} />
            </div>
          </Link>
          <h4 className="text-cusblack">Product Details</h4>
          <div className="w-8"></div>
        </section>

        {/* WHITE CARD WITH PICTURE AND DETAILS */}
        <article className="w-full bg-white md:rounded-2xl shadow-lg md:py-8 md:px-10 md:flex overflow-hidden">

          {/* LEFT SIDE: pictures */}
          <div className="md:w-1/3">

            {images.length > 0 ? (
              <img
                className="h-60 object-cover w-full md:rounded-2xl"
                src={images[selectedImage]}
                alt={item.name}
              />
            ) : (
              <div
                className={`${style ? style.bg : 'bg-gray-100'} h-60 w-full md:rounded-2xl flex items-center justify-center text-8xl`}
              >
                {style ? style.icon : '📦'}
              </div>
            )}

            {/* small pictures (only when the product has more than one) */}
            {images.length > 1 && (
              <div className="px-2 md:px-0 flex mt-4">
                {images.map((image, index) => (
                  <img
                    key={index}
                    src={image}
                    alt={item.name}
                    onClick={() => setSelectedImage(index)}
                    className={`${
                      selectedImage === index ? 'border-2 border-cusblack brightness-90' : ''
                    } md:w-14 md:h-14 h-16 w-16 rounded-xl object-cover mr-3 cursor-pointer duration-100`}
                  />
                ))}
              </div>
            )}

          </div>

          {/* RIGHT SIDE: name, price and buttons */}
          <div className="px-2 md:px-0 mt-3 md:mt-0 md:ml-6 py-2 md:w-2/3">

            <p className="flex items-center text-sm text-gray-400">
              {item.category}
              <KeyboardArrowRightIcon sx={{ fontSize: 16 }} className="mx-1" />
              {item.brand}
            </p>

            <h1 className="text-3xl text-cusblack font-medium my-3">{item.name}</h1>

            <p className="text-sm text-gray-400">
              {item.color} · ⭐ {item.rating}
            </p>

            <p className="my-3 font-semibold text-lg text-cusblack">
              ₹{item.price.toLocaleString('en-IN')}
            </p>

            <p className={`text-sm ${stockColor}`}>{stockText}</p>

            <p className="text-sm text-gray-500 leading-relaxed mt-3">{item.description}</p>

            {/* ADD TO BASKET AND WISHLIST BUTTONS */}
            <div className="flex mt-5 w-full">

              <button
                onClick={() => store.addToCart(item)}
                disabled={item.stock === 0}
                className="w-4/5 md:w-3/5 bg-cusblack py-4 text-white rounded-lg text-sm active:bg-gray-800 duration-100 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span className="flex justify-center items-center">
                  Add to basket
                  <ShoppingCartIcon sx={{ fontSize: 20 }} className="ml-2" />
                </span>
              </button>

              <button
                onClick={() => store.toggleWishlist(item)}
                className="w-1/5 ml-2 bg-white border border-cusblack py-4 text-cusblack rounded-lg text-sm flex justify-center items-center"
              >
                {isLiked ? (
                  <FavoriteIcon sx={{ fontSize: 20 }} className="text-red-500" />
                ) : (
                  <FavoriteBorderIcon sx={{ fontSize: 20 }} />
                )}
              </button>

            </div>
          </div>

        </article>

        {/* YOU MAY ALSO LIKE */}
        <section className="text-cusblack p-2 md:px-10 md:py-6 mt-14 bg-white md:rounded-2xl shadow-lg">
          <p className="mb-4 font-medium text-lg">You may also like:</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-6">
            {related.map((product) => (
              <ProductCard
                key={product.id}
                item={product}
                isLiked={store.wishlist.some((saved) => saved.id === product.id)}
                onLike={() => store.toggleWishlist(product)}
              />
            ))}
          </div>
        </section>

      </div>
    </main>
  )
}

export default ProductDetails
