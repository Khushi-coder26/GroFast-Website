import React from 'react'
import { FaHeart, FaPlus } from 'react-icons/fa'
import Button from '../Button/Button'

const Cards = ({image,name, price}) => {
    return (
        <div className='bg-zinc-100 p-5 rounded-xl'>

            {/* Card Icons */}
            <div className='flex justify-between '>
                <span className='text-3xl text-zinc-300'>
                    <FaHeart />
                </span >
                <button className='bg-linear-to-b from-green-500 to-green-700 text-white text-xl px-4 py-4 rounded-lg'>
                    <FaPlus />
                </button>
            </div>



            {/* Card Image */}
            <div className='w-full h-50 '>
                <img src={image} className='w-full h-full object-contain
                ' />
            </div>

            {/* Card Content */}
            <div className='text-center'>
                <h3 className='text-2xl font-semibold '>{name}</h3>
                <p className='text-2xl font-bold mt-4 mb-3'>{price}</p>
                <Button content="Shop Now" />
            </div>
        </div>
    )
}

export default Cards