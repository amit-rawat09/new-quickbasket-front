import React, { useEffect, useState } from 'react'
import { useAppContext } from '../context/AppContext.jsx'
import axios from 'axios'

const Orders = () => {

    const [myOrders, setMyOrders] = useState([])
    const { currency, user } = useAppContext()

    const fetchMyOrders = async () => {
        try {
            const { data } = await axios.get(`/api/order/user?userId=${user._id}`)

            if (data.success) {
                setMyOrders(data.orders)
            }

        } catch (error) {
            console.error(error);

        }
    }

    useEffect(() => {
        fetchMyOrders()
    }, [user]) 

    return ( 
        <div className='mt-16 pb-16'>
            <div className="flex flex-col items-end w-max mb-8">
                <p className='text-xl font-medium uppercase'>My Orders</p>
                <div className="h-0.5 w-16 bg-primary rounded-full"></div>
            </div>

            {
                myOrders.map((item, idx) => (
                    <div key={idx} className="border border-gray-300 rounded-lg mb-10 py-5 max-w-full px-4">
                        <p className='flex justify-between md:items-center text-gray-400 md:font-medium max-md:flex-col'>
                            <span>OrderId : {item._id}</span>
                            <span>Payment : {item.paymentType}</span>
                            <span>Total Amount : {currency} {item.amount}</span>
                        </p>
                        {
                            item.items.map((itm, idx) => (

                                <div key={idx} className={`relative bg-white text-gray-500/70 ${item.items.length !== idx + 1 && "border-b"} border-gray-300 flex flex-col md:flex-row md:items-center justify-between py-5 md:gap-16 w-full max-w-full`}>

                                    <div className="flex items-center mb-4 md:mb-0">

                                        <div className="bg-primary/10 p-4 rounded-lg">
                                            <img src={itm.product.image[0]} alt="image" className='w-16 h-16' />
                                        </div>

                                        <div className="ml-4">
                                            <h2 className='text-xl font-medium text-gray-800'>{itm.product.name}</h2>
                                            <p>Category: {itm.product.category}</p>
                                        </div>

                                    </div>

                                    <div className="flex-col flex justify-center md:ml-8 mb-4 md:mb-0">
                                        <p>Quantity: {itm.quantity || "1"} </p>
                                        <p>Status: {item.status} </p>
                                        <p>Date: {new Date(item.createdAt).toLocaleString()} </p>
                                    </div>
                                    <p className='text-primary text-lg font-medium'>Amount:{currency} {itm.quantity * itm.product.offerPrice}</p>
                                </div>
                            ))
                        }
                    </div>
                ))
            }

        </div>
    )
}

export default Orders
