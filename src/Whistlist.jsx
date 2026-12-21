import React, { useContext } from 'react'
import { StoreContext } from './context/StoreContext'
import WishProduct from './WishProduct'

const Whistlist = () => {

  let store = useContext(StoreContext)

  return (
    <main className=" w-full min-h-screen relative bg-cusgray pb-10">
      <section className=" max-w-6xl mx-auto pt-5 px-5">

        {/* white card */}
        <div className="bg-white rounded-xl shadow-lg min-h-[450px] grid grid-cols-1 md:grid-cols-3 md:py-6 md:px-6 pb-3">

          {/* LEFT SIDE: WISHLIST PRODUCTS */}
          <div className="md:col-span-2 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-2 px-4 md:px-0">

            {store.wishlist.length > 0 ? (

              store.wishlist.map((item) => (
                <WishProduct
                  key={item.id}
                  item={item}
                  onRemove={() => store.removeFromWishlist(item.id)}
                />
              ))

            ) : (

              <div className="text-sm text-gray-400 col-span-2 md:col-span-3 lg:col-span-4 flex justify-center items-center">
                Your wishlist is empty
              </div>

            )}

          </div>

          {/* RIGHT SIDE: WISHLIST IMAGE */}
          <aside className="md:pl-10 row-start-1 md:col-start-3 mb-6 md:mb-0 h-48 md:h-full md:min-h-72">
            <div className="relative h-full">

              <div className="text-white flex justify-center items-center text-2xl absolute inset-0 rounded-xl bg-gray-600/60 font-bold">
                <h1>WISHLIST</h1>
              </div>

              <img
                src="https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800"
                className="object-cover rounded-xl w-full h-full"
                alt="Electronics gadgets"
              />

            </div>
          </aside>

        </div>
      </section>
    </main>
  )
}

export default Whistlist