import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import img1 from "./assets/b1.jpg"
import img2 from "./assets/b2.jpg"
import img3 from "./assets/b3.jpg"

// To use your own photos: put them in src/assets, import them here,
// and set `img` on a slide, e.g.
//   import phones from './assets/gadget1.jpg'
//   { img: phones, bg: '...', alt: '...' }
// With img: null, the gradient is shown instead.
const slides = [
  {
    img: img1,
    bg: 'linear-gradient(135deg,#0f172a,#1e3a8a 60%,#38bdf8)',
    alt: 'Latest smartphones',
  },
  {
    img: img2,
    bg: 'linear-gradient(135deg,#111827,#4c1d95 60%,#a78bfa)',
    alt: 'Laptops and tablets',
  },
  {
    img: img3,
    bg: 'linear-gradient(135deg,#0b1f1d,#0f766e 60%,#5eead4)',
    alt: 'Headphones and smartwatches',
  },
]

const Home = () => {
  const [current, setCurrent] = useState(0)
  const title = 'Gadgethub'

  // auto-rotate every 3 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 3000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="relative w-full h-[calc(100vh-60px)] overflow-hidden bg-gray-900">
      {/* Background slides (cross-fade) */}
      {slides.map((slide, i) => (
        <div
          key={i}
          role="img"
          aria-label={slide.alt}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-500 ${
            i === current ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            backgroundImage: slide.img
              ? `url(${slide.img}), ${slide.bg}`
              : slide.bg,
          }}
        />
      ))}

      {/* Dark overlay so the text stays readable */}
      <div className="absolute inset-0 bg-gray-900/30 pointer-events-none" />

      {/* Title, tagline, button */}
      <div className="absolute top-1/3 left-0 right-0 z-20 flex flex-col items-center px-4 text-white">
        <h1 className="flex overflow-hidden text-4xl md:text-6xl font-semibold">
          {title.split('').map((char, idx) => (
            <span
              key={idx}
              className="letter"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              {char}
            </span>
          ))}
        </h1>

        <p
          className="fade-up mt-3 text-sm md:text-base text-center"
          style={{ animationDelay: '1s' }}
        >
          Smart tech. Better everyday.
        </p>

        <Link
          to="/Product"
          className="fade-up mt-5 flex items-center text-sm underline"
          style={{ animationDelay: '1.2s' }}
        >
          Shop Gadgets
          <svg
            className="w-4 h-4 ml-2"
            fill="currentColor"
            viewBox="0 0 20 20"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </Link>
      </div>

      {/* Dots */}
      <div className="absolute bottom-4 left-0 right-0 z-20 flex justify-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`w-2 h-2 rounded-full ${
              i === current ? 'bg-white' : 'bg-white/40'
            }`}
          />
        ))}
      </div>
    </section>
  )
}

export default Home