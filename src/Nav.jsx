import React, { useState, useContext } from 'react'

import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom';
import MenuOutlinedIcon from '@mui/icons-material/MenuOutlined';
import DynamicFeedRoundedIcon from '@mui/icons-material/DynamicFeedRounded';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import FavoriteBorderOutlinedIcon from '@mui/icons-material/FavoriteBorderOutlined';
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';
import CloseOutlinedIcon from '@mui/icons-material/CloseOutlined';
import LoginIcon from '@mui/icons-material/Login';
import LogoutIcon from '@mui/icons-material/Logout';
import { StoreContext } from './context/StoreContext'


const Nav = () => {
  let[open,setOpen]=useState(true)
  let[showProfile,setShowProfile]=useState(false)

  let navigate = useNavigate()

  // cart and wishlist come from the store
  let store = useContext(StoreContext)

  // cart count = quantity of every product added together (2 phones + 1 watch = 3)
  let cartCount = 0
  store.cart.forEach((item) => {
    cartCount = cartCount + item.quantity
  })

  // wishlist count = number of products in the wishlist
  let wishCount = store.wishlist.length

  // this makes the navbar update every time the page changes (after sign in or sign out)
  useLocation()

  let user = store.user

  let handle=()=>{
    setOpen(false)
  }
  let close=()=>{
    setOpen(true)
  }

  // sign out: remove the saved person and open the sign in page
  let signOut = () => {
    store.logoutUser()
    setShowProfile(false)
    navigate('/Login')
  }

  return (
    <>
        <nav className='bg-olive-100 h-[60px] flex justify-between pl-[30px] pr-[40px] sticky top-0 z-50' >
        <aside
          className={`bg-white w-[200px] h-[692px] absolute left-0 top-0 flex items-center justify-center z-40 transition-transform duration-300 ${!open ? "translate-x-0" : "-translate-x-full"}`}
        >
          <button onClick={close} className='absolute top-5 right-5 '><CloseOutlinedIcon fontSize="medium" sx={{ color: "black" }}/></button>
          <ul className='leading-10'>
            <li ><Link to={"/"} onClick={close} className='text-black'>Home</Link></li>
            <li><Link to={"/Product"} onClick={close} className='text-black'>Shop</Link></li>
            <li><Link to={"/About"} onClick={close} className='text-black'>About</Link></li>
            <li><Link to={"/Ourstore"} onClick={close} className='text-black'>Our Store</Link></li>
          </ul>
        </aside>
            <div className=' h-[60px] w-[300px] flex items-center justify-end gap-[15px]'>
              <button onClick={handle} >
                <MenuOutlinedIcon fontSize="small" sx={{ color: "black" }} />
              </button >
              <h5 style={{ fontSize: "16px", fontWeight: "bold" }}>GadgetHub</h5>
            </div>
            <div className=' h-[60px] w-[300px] flex items-center gap-[15px] '>
              <Link to="/Product"> {<DynamicFeedRoundedIcon fontSize="medium" sx={{ color: "black" }} />} </Link>

              {/* CART ICON WITH COUNT (the number shows only when the cart has products) */}
              <Link to="/Cart" className="relative flex">
                <ShoppingBagOutlinedIcon fontSize="medium" sx={{ color: "black" }} />
                {cartCount > 0 && (
                  <div className="flex absolute text-xs font-light justify-center items-center text-white text-center w-4 h-4 bg-cusblack rounded-full bottom-0 right-0">
                    {cartCount}
                  </div>
                )}
              </Link>

              {/* WISHLIST ICON WITH COUNT (the number shows only when the wishlist has products) */}
              <Link to="/Whistlist" className="relative flex">
                <FavoriteBorderOutlinedIcon fontSize="medium" sx={{ color: "black" }} />
                {wishCount > 0 && (
                  <div className="flex absolute text-xs font-light justify-center items-center text-white text-center w-4 h-4 bg-cusblack rounded-full bottom-0 right-0">
                    {wishCount}
                  </div>
                )}
              </Link>

              {/* PROFILE BUTTON: opens a small box with Sign In (or the name and Sign out) */}
              <div className="relative">
                <button onClick={() => setShowProfile(!showProfile)} className="flex">
                  <AccountCircleOutlinedIcon fontSize="medium" sx={{ color: "black" }} />
                </button>

                {showProfile && (
                  <div className="p-3 bg-white absolute top-11 right-0 z-50 leading-relaxed rounded-lg shadow-lg text-xs text-cusblack">

                    {user ? (
                      <div>
                        <div className="bg-cusblack text-white p-3 rounded-lg">
                          <ul className="text-left w-28">
                            <li className="line-clamp-1">{user.name}</li>
                            <li className="line-clamp-1">{user.email}</li>
                          </ul>
                        </div>

                        <Link to="/Profile" onClick={() => setShowProfile(false)}>
                          <div className="hover:underline mt-2 flex items-center justify-end">
                            My Orders
                          </div>
                        </Link>

                        <button
                          onClick={signOut}
                          className="hover:underline mt-1 flex items-center justify-end w-full"
                        >
                          <LogoutIcon sx={{ fontSize: 20 }} className="mr-1" />
                          Sign out
                        </button>
                      </div>
                    ) : (
                      <Link to="/Login" onClick={() => setShowProfile(false)}>
                        <div className="hover:underline flex items-center">
                          <LoginIcon sx={{ fontSize: 20 }} className="mr-1" />
                          Sign In
                        </div>
                      </Link>
                    )}

                  </div>
                )}
              </div>
            </div> 

        </nav>


        <Outlet/>
    </>
  )
}

export default Nav