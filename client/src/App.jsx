import React from 'react'
import Navbar from './component/Navbar'
import { Route, Routes, useLocation } from 'react-router-dom'
import Home from './Pages/Home'
import {Toaster} from "react-hot-toast"
import Footer from './component/Footer'
import Login from './component/Login'
import { useAppContext } from './context/AppContext'
import AllProducts from './Pages/AllProducts'
import ProductsCategory from './Pages/ProductsCategory'
import ProductDetails from './Pages/ProductDetails'
import Cart from './Pages/Cart'

const App=()=>{
  const isSellerPath=useLocation().pathname.includes("seller");
  const {showUserLogin}=useAppContext();
  return(
    <div>
        {isSellerPath ? null :<Navbar/>}
        {showUserLogin ? <Login/> :null}

        <Toaster />

        <div className={`${isSellerPath ? "" : "px-6 md:px-16 1g:px-24 x1:px-32"}`} >
          <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/products' element={<AllProducts/>}/>
            <Route path='/products/:category' element={<ProductsCategory/>}/>
            <Route path='/products/:category/:id' element={<ProductDetails/>}/>
            <Route path='/cart' element={<Cart/>}/>
          </Routes>

        </div>
       {!isSellerPath && <Footer />}

    </div>
  )
}

export default App