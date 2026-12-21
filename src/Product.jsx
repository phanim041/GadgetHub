
import React, { useState, useContext, useEffect } from 'react'
import { StoreContext } from './context/StoreContext'

import ProductCard from './Productcard'
import ShopCarousel from './ShopCarousel'

import SearchIcon from '@mui/icons-material/Search'
import GridViewIcon from '@mui/icons-material/GridView'
import ViewColumnIcon from '@mui/icons-material/ViewColumn'
import SortIcon from '@mui/icons-material/Sort'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import TuneIcon from '@mui/icons-material/Tune'

import { getProducts } from './api/productAPI'
import { brands, categories } from './Productdata'

const Product = () => {

  const store = useContext(StoreContext)

  // PRODUCTS FROM FASTAPI
  const [products, setProducts] = useState([])

  // FILTER STATES
  const [brand, setBrand] = useState('All items')
  const [category, setCategory] = useState('All products')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState(0)
  const [grid, setGrid] = useState(4)

  // UI STATES
  const [sortOpen, setSortOpen] = useState(false)
  const [showCategories, setShowCategories] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // SORT OPTIONS
  const sortOptions = [
    { id: 0, label: 'Newest' },
    { id: 1, label: 'Price low to high' },
    { id: 2, label: 'Price high to low' },
  ]

  // FETCH PRODUCTS FROM FASTAPI
  useEffect(() => {

    const fetchProducts = async () => {

      try {

        setLoading(true)
        setError('')

        const data = await getProducts()

        setProducts(data)

      } catch (err) {

        console.error('Product API Error:', err)

        setError('Unable to load products. Please check the FastAPI server.')

      } finally {

        setLoading(false)

      }

    }

    fetchProducts()

  }, [])

  // FILTER PRODUCTS
  const shown = products.filter((item) => {

    const brandMatch =
      brand === 'All items' || item.brand === brand

    const categoryMatch =
      category === 'All products' || item.category === category

    const searchText = search.toLowerCase()

    const searchMatch =
      item.name.toLowerCase().includes(searchText) ||
      item.brand.toLowerCase().includes(searchText)

    return brandMatch && categoryMatch && searchMatch

  })

  // SORT PRODUCTS
  if (sort === 1) {
    shown.sort((a, b) => Number(a.price) - Number(b.price))
  }

  if (sort === 2) {
    shown.sort((a, b) => Number(b.price) - Number(a.price))
  }

  // GRID LAYOUT
  const gridClass =
    grid === 4
      ? 'grid-cols-2 md:grid-cols-4'
      : 'grid-cols-2 md:grid-cols-2'

  return (

    <main className="w-full min-h-screen bg-cusgray pb-10">

      {/* MOBILE CATEGORY BUTTON */}

      <button
        onClick={() => setShowCategories(!showCategories)}
        className="w-12 h-12 rounded-full bg-white fixed z-30 shadow-lg lg:hidden flex justify-center items-center bottom-0 left-0 m-5"
      >
        <TuneIcon className="text-cusblack" />
      </button>

      <div className="max-w-6xl mx-auto md:px-0">

        {/* BRAND FILTER AND SEARCH */}

        <section className="w-full px-1 md:px-0">

          <div className="md:flex items-center">

            <div className="flex flex-wrap items-center py-2">

              {brands.map((item) => (

                <button
                  key={item}
                  onClick={() => setBrand(item)}
                  className={`${
                    brand === item
                      ? 'bg-cusblack text-white shadow-lg'
                      : 'bg-white text-cusblack'
                  } py-2.5 px-6 rounded-3xl text-xs mr-3 mb-2 md:mb-0`}
                >
                  {item}
                </button>

              ))}

            </div>

            {/* SEARCH */}

            <div className="flex md:ml-auto justify-between items-center pr-4 grow rounded-3xl bg-white">

              <input
                type="text"
                placeholder="Search product"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="text-xs pl-4 rounded-3xl p-2.5 focus:outline-none w-full text-cusblack"
              />

              <SearchIcon
                sx={{ fontSize: 16 }}
                className="text-gray-400"
              />

            </div>

          </div>

        </section>

        <div className="grid grid-cols-4 gap-x-6">

          {/* CATEGORIES */}

          <aside
            onClick={() => setShowCategories(false)}
            className={`${
              showCategories ? 'fixed flex' : 'hidden'
            } lg:static lg:flex lg:p-4 lg:bg-transparent bg-gray-500/30 h-screen w-full top-0 left-0 z-20 justify-center items-center`}
          >

            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl px-5 py-6 shadow-lg w-2/3 md:w-1/2 lg:w-auto"
            >

              <h3 className="font-semibold mb-3 text-lg text-cusblack">
                Categories
              </h3>

              <ul className="leading-10 text-xs text-gray-400">

                {categories.map((item) => (

                  <li key={item}>

                    <button
                      onClick={() => {
                        setCategory(item)
                        setShowCategories(false)
                      }}
                      className={`${
                        category === item
                          ? 'font-semibold text-cusblack'
                          : ''
                      } cursor-pointer`}
                    >
                      {item}
                    </button>

                  </li>

                ))}

              </ul>

            </div>

          </aside>

          {/* PRODUCTS SECTION */}

          <section className="col-span-4 lg:col-span-3 flex flex-col py-4 mx-2 md:mx-0">

            <ShopCarousel />

            <div className="rounded-2xl overflow-hidden shadow-lg w-full bg-white mt-6 px-5 py-4">

              {/* GRID AND SORT BUTTONS */}

              <div className="mb-3">

                <div className="flex justify-between items-center text-gray-600 text-sm relative">

                  <div className="flex">

                    <button
                      onClick={() => setGrid(4)}
                      className="p-1 flex justify-center items-center rounded-full hover:bg-gray-100 active:bg-gray-200 cursor-pointer duration-200"
                    >
                      <GridViewIcon fontSize="small" />
                    </button>

                    <button
                      onClick={() => setGrid(2)}
                      className="p-1 flex justify-center items-center rounded-full hover:bg-gray-100 active:bg-gray-200 cursor-pointer duration-200"
                    >
                      <ViewColumnIcon fontSize="small" />
                    </button>

                  </div>

                  {/* SORT BUTTON */}

                  <button
                    onClick={() => setSortOpen(!sortOpen)}
                    className="flex items-center hover:bg-gray-100 py-1 px-2 rounded-md active:bg-gray-200"
                  >
                    <SortIcon fontSize="small" className="mr-1" />
                    Sort

                    <KeyboardArrowDownIcon
                      sx={{ fontSize: 16 }}
                      className="ml-1"
                    />

                  </button>

                  {/* SORT MENU */}

                  {sortOpen && (

                    <ul className="absolute top-7 right-0 shadow-lg rounded-md text-sm bg-white text-gray-500 z-20 px-2 py-2">

                      {sortOptions.map((item) => (

                        <li
                          key={item.id}
                          className="py-1 px-2 rounded-sm hover:bg-gray-100 active:bg-gray-200"
                        >

                          <button
                            className="w-full"
                            onClick={() => {
                              setSort(item.id)
                              setSortOpen(false)
                            }}
                          >
                            {item.label}
                          </button>

                        </li>

                      ))}

                    </ul>

                  )}

                </div>

              </div>

              {/* PRODUCT CARDS */}

              <div className={`grid ${gridClass} gap-x-4 gap-y-6`}>

                {loading ? (

                  Array.from({ length: 8 }).map((item, index) => (

                    <div key={index} className="animate-pulse">

                      <div className="w-full aspect-square rounded-xl bg-gray-200"></div>

                      <div className="px-2 py-2">

                        <div className="h-3 bg-gray-200 rounded w-3/4"></div>

                        <div className="h-3 bg-gray-200 rounded w-1/2 mt-3"></div>

                        <div className="h-3 bg-gray-200 rounded w-1/3 mt-3"></div>

                      </div>

                    </div>

                  ))

                ) : error ? (

                  <p className="col-span-full text-center text-red-500 py-10">
                    {error}
                  </p>

                ) : shown.length === 0 ? (

                  <p className="col-span-full text-center text-sm text-gray-400 py-10">
                    No item found
                  </p>

                ) : (

                  shown.map((item) => (

                    <ProductCard
                      key={item.id}
                      item={item}
                      isLiked={store.wishlist.some(
                        (product) => product.id === item.id
                      )}
                      onLike={() => store.toggleWishlist(item)}
                    />

                  ))

                )}

              </div>

            </div>

          </section>

        </div>

      </div>

    </main>

  )

}

export default Product
