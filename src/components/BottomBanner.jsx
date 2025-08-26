import React from 'react'
import { assets, features } from "../assets/assets.js"
const BottomBanner = () => {
    return (
        <div className='mt-24 relative'>
            <img src={assets.bottom_banner_image} alt="bottom img" className='hidden md:block w-full' />
            <img src={assets.bottom_banner_image_sm} alt="bottom img" className=' md:hidden w-full' />

            <div className="absolute inset-0 flex flex-col items-center md:items-end md:justify-center pt-16 md:pt-0 md:pr-24">
                <div className="">
                    <h1 className='text-2xl md:text-3xl font-semibold text-primary mb-6'>Why we are the Beat?</h1>
                    {features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-4 mt-2">
                            <img src={feature.icon} alt={feature.title} className='md:w-11 w-9' />
                            <div className="">
                                <h3 className='text-lg md:text-xl font-semibold'>{feature.title}</h3>
                                <p className='text-gray-500/70 text-xs md:text-sm'>{feature.title}</p>
                            </div>

                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default BottomBanner
