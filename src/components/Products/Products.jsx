import React, { useState } from 'react'
import Heading from '../Heading/Heading/'
import ProductList from '../ProductList/ProductList'
import Cards from '../Cards/Cards'
import { Link } from 'react-router-dom'




const Products = () => {

    const categories = ['All', 'Fruits & Veggies', 'Rice & Flour', 'Pulses', 'Spices & Seasonings', 'Oils & Fats', 'Dairy & Eggs', 'Bakery', 'Snacks', 'Packaged Food', 'Beverages', 'Meat & Seafood', 'Dry Fruits & Seeds', 'Personal Care', 'Kitchen Essentials']
    const [activeTab, setActiveTab] = useState('All');

    let filteredItems = activeTab === 'All' ? ProductList : ProductList.filter(item => item.category === activeTab)

    const renderCards = filteredItems.slice(0, 8).map(product => {
        return (
            <Cards image={product.image} title={product.name} price={product.price} />
        )
    })

    return (
        <section>
            <div className='max-w-[1400px] mx-auto px-10 py-20'>

                <Heading highlight="Our" heading="Products" />

                {/* Tabs */}
                <div className='grid  md:grid-cols-5 grid-cols-4 gap-3 justify-center mt-10  '>
                    {categories.map(category => {
                        return (
                            <button key={category}
                                className={`px-5 py-2 text-lg rounded-lg cursor-pointer
                            ${activeTab === category ? 'bg-linear-to-b from-green-500 to-green-600 text-white' : 'bg-zinc-200'}`}
                                onClick={() => setActiveTab(category)}>
                                {category}
                            </button>
                        )
                    })}
                </div>

                {/* Product Listing */}
                <div className='grid grid-cols-1 md:grid-cols-4 gap-9 mt-20'>
                    {renderCards}
                </div>

                <div className='mt-15 mx-auto w-fit '>
                    <Link to="/allproducts" className='bg-linear-to-b from-green-500 to-green-700 text-white px-8 py-3 rounded-4xl md:text-lg text-md hover:scale-105 hover:to-green-800 transition-all duration-300 cursor-pointer'>
                        View All
                    </Link>                
                </div>
            </div>
        </section>
    )
}

export default Products

