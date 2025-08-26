import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import axios from 'axios'

axios.defaults.withCredentials = true;
axios.defaults.baseURL = import.meta.env.VITE_BACKEND_URL;

export const AppContext = createContext();

export const AppContextProvider = ({ children }) => {

    const currency = import.meta.env.VITE_CURRENCY;
    const navigate = useNavigate()
    const [user, setUser] = useState(null)
    const [isseller, setIsseller] = useState(false)
    const [showUserLogin, setShowUserLogin] = useState(false)
    const [products, setProducts] = useState([])

    const [cartItems, setCartItems] = useState({})
    const [searchQuery, setSearchQuery] = useState({})

    // FETCH SELLER STATUS
    const fetchSeller = async () => {
        try {
            const { data } = await axios.get("/api/seller/is-auth")
            if (data.success) {
                setIsseller(true)
            }
            else {
                setIsseller(false)
            }
        } catch (error) {
            setIsseller(false)
        }
    }

    // FETCH USER STATUS , USER DATA AND CART
    const fetchUser = async () => {
        try {
            const { data } = await axios.get("/api/user/is-auth")
            if (data.success) {
                setUser(data.user)
                setCartItems(data.user.cartItems)
            }
        } catch (error) {
            setUser(null)
        }
    }

    // FETECH ALL PRODUCTS
    const fetchProducts = async () => {
        try {
            const { data } = await axios.get('/api/product/list')

            if (data.success) {
                setProducts(data.products)
            }
            else {
                toast.error("Failed to Fetch Products")
            }
        } catch (error) {
            toast.error("Failed to Fetch Product")
        }
    }

    // GET CART ITEM COUNT
    const getCartCount = () => {
        let totalCount = 0;
        for (const item in cartItems) {
            totalCount += cartItems[item]
        }
        return totalCount
    }

    // GET CART TOTAL AMOUNT
    const getCartAmount = () => {
        let totalAmount = 0;
        for (const items in cartItems) {
            let itemInfo = products.find((product) => product._id === items)
            if (cartItems[items] > 0) {
                totalAmount += itemInfo.offerPrice * cartItems[items]
            }
        }
        return Math.floor(totalAmount * 100) / 100
    }

    useEffect(() => {
        fetchProducts(), fetchSeller(), fetchUser()
    }, [])

    // ADD PRODUCTS TO CART
    const addToCart = (itemId) => {
        let cartData = structuredClone(cartItems);

        if (cartData[itemId]) {
            cartData[itemId] += 1;
        }
        else {
            cartData[itemId] = 1
        }
        setCartItems(cartData)
        toast.success("Added To Cart")
    }

    // REMOVE PRODUCTS TO CART
    const removeFromCart = (itemId) => {
        let cartData = structuredClone(cartItems);

        if (cartData[itemId]) {
            cartData[itemId] -= 1;
            if (cartData[itemId] === 0) {
                delete cartData[itemId]
            }
        }
        setCartItems(cartData)
        toast.success("Remove From Cart")
    }

    // UPDATE CART ITEM QUANTITY
    const updateCartItems = (itemId, quanity) => {
        let cartData = structuredClone(cartItems);
        cartData[itemId] = quanity

        setCartItems(cartData)
        toast.success("Cart Updated")
    }

    // UPDATE DATABASE CART ITEMS
    useEffect(() => {
        const updateCart = async () => {
            try {
                const { data } = await axios.post("/api/cart/update", {userId:user._id, cartItems })
                if (!data.success) {
                    toast.error(data.message)
                }
            } catch (error) {
                toast.error(error.message)
            }
        }
        if (user) {
            updateCart()
        }
    }, [cartItems])


    const value = { navigate, user, setUser, isseller, setIsseller,setCartItems, setShowUserLogin, showUserLogin, products, currency, addToCart, cartItems, updateCartItems, removeFromCart, searchQuery, setSearchQuery, getCartAmount, getCartCount, axios, fetchProducts }
    return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export const useAppContext = () => {
    return useContext(AppContext)
} 