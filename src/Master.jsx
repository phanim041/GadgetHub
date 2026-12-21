
import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import Home from './Home'
import Nav from './Nav'
import Product from './Product'
import Cart from './Cart'
import Whistlist from './Whistlist'
import Profile from './Profile'
import About from './About'
import Ourstore from './Ourstore'
import ProductDetails from './ProductDetails'
import Login from './Login'
import Register from './Register'
import Checkout from './Checkout'
import Success from './Success'

const Master = () => {
  return (
    <BrowserRouter>
      <Nav />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Product" element={<Product />} />
        <Route path="/Cart" element={<Cart />} />
        <Route path="/Whistlist" element={<Whistlist />} />
        <Route path="/Profile" element={<Profile />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Register" element={<Register />} />
        <Route path="/About" element={<About />} />
        <Route path="/Ourstore" element={<Ourstore />} />
        <Route path="/ProductDetails/:id" element={<ProductDetails />} />
        <Route path="/Checkout" element={<Checkout />} />
        <Route path="/Success" element={<Success />} />
      </Routes>
    </BrowserRouter>
  )
}

export default Master
