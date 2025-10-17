import { useEffect, useState, useContext, createContext } from 'react';
import { useNavigate } from "react-router-dom";
export const AppContext=createContext();
import toast from "react-hot-toast"
import { dummyProducts } from '../assets/assets';

export const AppContextProvider=({children})=>{
    
     const currency=import.meta.env.VITE_CURRENCY;

    const navigate= useNavigate();
    const [user,setUser]=useState(null)
    const [isSeller, setIsSeller]=useState(false)
    const [showUserLogin, setShowUserLogin]=useState(false)
    const [products, setproducts]=useState([])

    const [cartItems, setCartItems]=useState({})
    const [searchQuery, setSearchQuery]=useState({})

//Fetch all products
    const fetchProducts = async ()=>{
        setproducts(dummyProducts)
    }

    //Add Product to cart
    const addToCart = (itemId)=>{
        let cartData=structuredClone(cartItems);

        if(cartData[itemId]){
            cartData[itemId] +=1;
        }else{
            cartData[itemId] = 1;
        }
        setCartItems(cartData);
        toast.success("Added to Cart");
    }

    //update cart Items quantity
    const updateCartItems=(itemId,quantity)=>{
        let cartData=structuredClone(cartItems);

        cartData[itemId]=quantity;
        setCartItems(cartData)
        toast.success("Cart Updated")
    }
    
    //Remove from cart
    const removeCart=(itemId)=>{
        let cartData=structuredClone(cartItems);
        if(cartData[itemId]){
            cartData -=1;
        if(cartData[itemId] === 0){
            delete cartData[itemId];
        }
    }
    toast.success("Removed From Cart")
    setCartItems(cartData)
    }

    //Get cart item Count
    const getCartCount=()=>{
        let totalCount=0;
        for(const item in cartItems){
            totalCount +=cartItems[item];
        }
        return totalCount;
    }
    //Get Cart Amount
    const getCartAmount=()=>{
        let totalAmount=0;
        for(const item in cartItems){
            let itemInfo=products.find((product)=>product._id===item);
            if(cartItems[item]>0){
                totalAmount +=itemInfo.offerPrice * cartItems[item];
            }
        }
        return Math.floor(totalAmount*100)/100;
    }

    useEffect(()=>{
        fetchProducts()
    },[])

    const value={navigate, user ,setUser,isSeller,setIsSeller,
        showUserLogin,setShowUserLogin, products,currency,addToCart,updateCartItems
        ,removeCart,cartItems,searchQuery, setSearchQuery, getCartAmount, getCartCount }

    return <AppContext.Provider value={value}>
        {children}  
        </AppContext.Provider>
}

export const useAppContext=()=>{
    return useContext(AppContext)
}
