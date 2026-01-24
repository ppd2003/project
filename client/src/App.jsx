import React from 'react'
import Navbar from './component/Navbar'
import { Route, Routes, useLocation } from 'react-router-dom'
import Home from './Pages/Home'
import {Toaster} from "react-hot-toast"
import Footer from './component/Footer'
import Login from './component/Login'
import AllProducts from './Pages/AllProducts'
import ProductsCategory from './Pages/ProductsCategory'
import ProductDetails from './Pages/ProductDetails'
import Cart from './Pages/Cart'
import AddAddress from './Pages/AddAddress'
import MyOrders from './Pages/MyOrders'
import SellerLogin from './component/seller/SellerLogin'
import SellerLayout from './Pages/seller/SellerLayout'
import { AddProduct } from './Pages/seller/AddProduct'
import ProductList from './Pages/seller/ProductList'
import Orders from './Pages/seller/Orders'
import { useAppContext } from './context/AppContext'
import Loading from './component/Loading'




const App=()=>{
  const isSellerPath=useLocation().pathname.includes("seller");
  const {showUserLogin, isSeller} = useAppContext();

  return(
    <div className='text-default min-h-screen text-gray-700 bg-white flex flex-col justify-between'>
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
            <Route path='/add-address' element={<AddAddress/>}/>
            <Route path='/my-orders' element={<MyOrders/>}/>
            <Route path='/loader' element={<Loading/>}/>

            <Route path='/seller' element={isSeller ? <SellerLayout/> : <SellerLogin/>}>

            <Route index element={isSeller ? <AddProduct/> : null}/>
            <Route path='product-list' element={<ProductList/>}/>
            <Route path='orders' element={<Orders/>}/>

            </Route>
          </Routes>

        </div>
       {!isSellerPath && <Footer />}

    </div>
  )
}

export default App