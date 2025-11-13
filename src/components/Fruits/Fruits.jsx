import React from 'react'
import CategoryPage from '../CategoryPage/CategoryPage/'
import BgFruits from '../../assets/bg-fruits-veggies-image.jpg'

const Fruits = () => {
  return (
    <div>
      <CategoryPage title="Fruits" bgImage={BgFruits} categories={['Fruits & Veggies']}/>
    </div>
  )
}

export default Fruits