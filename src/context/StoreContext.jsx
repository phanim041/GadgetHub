import React, { createContext, useState, useEffect } from 'react'
import API from '../api/axiosInstance'

export const StoreContext = createContext()

// =====================================
// READ SAVED DATA SAFELY
// =====================================

const getSavedData = (key) => {
  try {
    const savedData = localStorage.getItem(key)
    return savedData ? JSON.parse(savedData) : []
  } catch (error) {
    console.error(`Unable to read ${key}:`, error)
    return []
  }
}

// =====================================
// READ LOGGED-IN USER
// =====================================

const getSavedUser = () => {
  try {
    const savedUser = localStorage.getItem('user')
    const token = localStorage.getItem('access_token')

    if (!savedUser || !token) {
      return null
    }

    return JSON.parse(savedUser)

  } catch {
    return null
  }
}

// =====================================
// HANDLE FASTAPI ERRORS
// =====================================

const getErrorMessage = (error, defaultMessage) => {

  const detail = error.response?.data?.detail

  if (typeof detail === 'string') {
    return detail
  }

  if (Array.isArray(detail)) {
    return detail.map((item) => item.msg).join(', ')
  }

  return defaultMessage
}

// =====================================
// STORE PROVIDER
// =====================================

const StoreProvider = ({ children }) => {

  // LOGGED-IN USER
  const [user, setUser] = useState(getSavedUser)

  // USER-SPECIFIC CART
  const [cart, setCart] = useState(() => {

    const currentUser = getSavedUser()

    const cartKey = currentUser
      ? `cart_${currentUser.id}`
      : 'cart_guest'

    return getSavedData(cartKey)
  })

  // USER-SPECIFIC WISHLIST
  const [wishlist, setWishlist] = useState(() => {

    const currentUser = getSavedUser()

    const wishlistKey = currentUser
      ? `wishlist_${currentUser.id}`
      : 'wishlist_guest'

    return getSavedData(wishlistKey)
  })

  // USER ORDERS
  const [orders, setOrders] = useState([])
  const [loadingOrders, setLoadingOrders] = useState(false)

  // SAVE USER-SPECIFIC CART
  useEffect(() => {

    const cartKey = user
      ? `cart_${user.id}`
      : 'cart_guest'

    localStorage.setItem(cartKey, JSON.stringify(cart))

  }, [cart, user?.id])

  // SAVE USER-SPECIFIC WISHLIST
  useEffect(() => {

    const wishlistKey = user
      ? `wishlist_${user.id}`
      : 'wishlist_guest'

    localStorage.setItem(
      wishlistKey,
      JSON.stringify(wishlist)
    )

  }, [wishlist, user?.id])

  // =====================================
  // REGISTER USER - FASTAPI
  // =====================================

  const registerUser = async (username, email, password) => {

    try {

      const newUser = {
        username: username.trim(),
        email: email.trim().toLowerCase(),
        password
      }

      await API.post('/auth/register', newUser)

      return true

    } catch (error) {

      throw new Error(
        getErrorMessage(
          error,
          'Registration failed. Please try again.'
        )
      )
    }
  }

  // =====================================
  // LOGIN USER - FASTAPI
  // =====================================

  const loginUser = async (email, password) => {

    try {

      const response = await API.post('/auth/login', {
        email: email.trim().toLowerCase(),
        password
      })

      const account = response.data.user
      const token = response.data.access_token

      if (!account || !token) {
        throw new Error('Invalid login response.')
      }

      const loggedInUser = {
        id: account.id,
        name: account.username,
        email: account.email
      }

      // Load this user's cart
      const savedCart = getSavedData(
        `cart_${loggedInUser.id}`
      )

      setCart(savedCart)

      // Load this user's wishlist
      const savedWishlist = getSavedData(
        `wishlist_${loggedInUser.id}`
      )

      setWishlist(savedWishlist)

      // Save JWT token
      localStorage.setItem('access_token', token)

      // Save logged-in user
      localStorage.setItem(
        'user',
        JSON.stringify(loggedInUser)
      )

      setOrders([])
      setUser(loggedInUser)

      return loggedInUser

    } catch (error) {

      throw new Error(
        getErrorMessage(
          error,
          'Login failed. Please try again.'
        )
      )
    }
  }

  // =====================================
  // LOGOUT USER
  // =====================================

  const logoutUser = () => {

    if (user) {

      localStorage.setItem(
        `cart_${user.id}`,
        JSON.stringify(cart)
      )

      localStorage.setItem(
        `wishlist_${user.id}`,
        JSON.stringify(wishlist)
      )
    }

    // Load guest cart and wishlist
    setCart(getSavedData('cart_guest'))
    setWishlist(getSavedData('wishlist_guest'))

    // Remove user and JWT token
    localStorage.removeItem('user')
    localStorage.removeItem('access_token')

    setUser(null)
    setOrders([])
  }

  // =====================================
  // ADD TO CART
  // =====================================

  const addToCart = (product) => {

    setCart((previousCart) => {

      const exists = previousCart.find(
        (item) => item.id === product.id
      )

      if (exists) {

        return previousCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      return [
        ...previousCart,
        { ...product, quantity: 1 }
      ]
    })
  }

  // =====================================
  // INCREASE QUANTITY
  // =====================================

  const increaseQuantity = (id) => {

    setCart((previousCart) =>
      previousCart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    )
  }

  // =====================================
  // DECREASE QUANTITY
  // =====================================

  const decreaseQuantity = (id) => {

    setCart((previousCart) =>
      previousCart.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    )
  }

  // =====================================
  // REMOVE FROM CART
  // =====================================

  const removeFromCart = (id) => {

    setCart((previousCart) =>
      previousCart.filter((item) => item.id !== id)
    )
  }

  // =====================================
  // CLEAR CART
  // =====================================

  const clearCart = () => {
    setCart([])
  }

  // =====================================
  // ADD OR REMOVE WISHLIST
  // =====================================

  const toggleWishlist = (product) => {

    setWishlist((previousWishlist) => {

      const exists = previousWishlist.find(
        (item) => item.id === product.id
      )

      if (exists) {

        return previousWishlist.filter(
          (item) => item.id !== product.id
        )
      }

      return [...previousWishlist, product]
    })
  }

  // =====================================
  // REMOVE FROM WISHLIST
  // =====================================

  const removeFromWishlist = (id) => {

    setWishlist((previousWishlist) =>
      previousWishlist.filter(
        (item) => item.id !== id
      )
    )
  }

  // =====================================
  // MOVE WISHLIST PRODUCT TO CART
  // =====================================

  const moveToCart = (product) => {

    addToCart(product)

    removeFromWishlist(product.id)
  }

  // =====================================
  // PLACE ORDER - FASTAPI
  // =====================================

  const placeOrder = async (orderDetails) => {

    if (!user) {

      throw new Error(
        'Please log in before placing an order.'
      )
    }

    if (cart.length === 0) {

      throw new Error('Your cart is empty.')
    }

    try {

      const newOrder = {

        customerName: orderDetails.fullName,

        phone: orderDetails.phone,

        address: {
          street: orderDetails.address,
          city: orderDetails.city,
          pincode: orderDetails.pincode
        },

        items: cart.map((item) => ({
          productId: item.id,
          quantity: item.quantity
        })),

        paymentMethod: 'Cash on Delivery'
      }

      const response = await API.post(
        '/orders',
        newOrder
      )

      setOrders((previousOrders) => [
        response.data,
        ...previousOrders
      ])

      clearCart()

      return response.data

    } catch (error) {

      throw new Error(
        getErrorMessage(
          error,
          'Unable to place order. Please try again.'
        )
      )
    }
  }

  // =====================================
  // FETCH LOGGED-IN USER ORDERS
  // =====================================

  const fetchOrders = async () => {

    if (!user) {

      setOrders([])

      return []
    }

    setLoadingOrders(true)

    try {

      const response = await API.get('/orders')

      setOrders(response.data)

      return response.data

    } catch (error) {

      console.error(
        'Unable to fetch orders:',
        error
      )

      setOrders([])

      return []

    } finally {

      setLoadingOrders(false)
    }
  }

  // =====================================
  // CANCEL ORDER - FASTAPI
  // =====================================

  const cancelOrder = async (orderId) => {

    if (!user) {

      throw new Error(
        'Please log in to cancel an order.'
      )
    }

    try {

      const response = await API.patch(
        `/orders/${orderId}/cancel`
      )

      setOrders((previousOrders) =>
        previousOrders.map((item) =>
          String(item.id) === String(orderId)
            ? response.data
            : item
        )
      )

      return response.data

    } catch (error) {

      throw new Error(
        getErrorMessage(
          error,
          'Unable to cancel order. Please try again.'
        )
      )
    }
  }

  // =====================================
  // CONTEXT VALUE
  // =====================================

  const value = {

    cart,
    wishlist,
    user,
    orders,
    loadingOrders,

    registerUser,
    loginUser,
    logoutUser,

    addToCart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,

    toggleWishlist,
    removeFromWishlist,
    moveToCart,

    placeOrder,
    fetchOrders,
    cancelOrder
  }

  return (
    <StoreContext.Provider value={value}>
      {children}
    </StoreContext.Provider>
  )
}

export default StoreProvider