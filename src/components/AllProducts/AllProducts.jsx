import React from 'react'
import BgAllProducts from '../../assets/bg-all-products.webp'
import CategoryPage from '../CategoryPage/CategoryPage/'


const AllProducts = () => {
  return (
    <div>
      <CategoryPage title="All Products" bgImage={BgAllProducts} categories={['All']}/>

    </div>
  )
}

export default AllProducts