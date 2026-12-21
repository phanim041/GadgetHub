
import React, { useState, useEffect } from 'react'

let banners = [
  'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1400',
  'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=1400',
  'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1400'
]

const ShopCarousel = () => {

  let [active, setActive] = useState(0)

  useEffect(() => {

    let timer = setInterval(() => {
      setActive((previous) => (previous + 1) % banners.length)
    }, 4000)

    return () => clearInterval(timer)

  }, [])

  return (

    <div className="rounded-2xl overflow-hidden shadow-lg relative">

      <img
        src={banners[active]}
        alt="GadgetHub electronics promotion"
        className="bg-white h-24 object-cover md:h-64 w-full pointer-events-none"
      />

      {/* DOT INDICATORS */}
      <div className="absolute top-5 left-5 flex gap-3">

        {banners.map((item, index) => (

          <button
            key={index}
            onClick={() => setActive(index)}
            className={`w-2 h-2 rounded-full ${
              active === index ? 'bg-black' : 'bg-black/40'
            }`}
          />

        ))}

      </div>

    </div>

  )
}

export default ShopCarousel