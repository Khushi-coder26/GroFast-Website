import React from 'react'
import Banner from '../Banner/Banner/'
import products from '../ProductList/ProductList'
import Cards from '../Cards/Cards/'

const CategoryPage = ({title, bgImage, categories=[]}) => {

  let filteredItems = categories.includes('All')
  ? products : products.filter(item=> categories.includes(item.category))

  const renderProduct = filteredItems.map(product=>{
    return(
      <Cards   image={product.image} name={product.name} price={product.price}/>
    )
  })

  return (
    <div>
      <Banner title={title} bgImage={bgImage}/>

      <div className='grid grid-col-1 md:grid-cols-4 gap-9 py-20 max-w-[1400px] max-auto px-10'>
        {renderProduct}
      </div>
    </div>
  )
}

export default CategoryPage