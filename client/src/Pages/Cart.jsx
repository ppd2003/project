import React, { useState } from 'react'
import { useAppContext } from '../context/AppContext'
import { dummyAddress } from '../assets/assets';

const Cart = () => {
  const { products, currency, cartItems, removeFromCart, getCartCount, getCartAmount, updateCartItem, navigate, } = useAppContext();
  const [cartArray, setCartArray] = useState([]);
  const [address, setAddress] = useState(dummyAddress);
  const [showAddress, setShowAddress] = useState(false)
  const [selectedAddress, setSelectedAddress]=useState(dummyAddress[0]);
  const [payments, setPayments]=useState("COD");



  return (
    <div className='flex flex-col md:flex-row py-16 max-w-6xl w-full px-6 mx-auto'>
      <div>
        <div>Cart Details</div>
        <p>YOu have items in cart an place order</p>
      </div>
    </div>
  )
}

export default Cart