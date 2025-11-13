import React from 'react'
import CategoryPage  from '../CategoryPage/CategoryPage/'
import BgRice from '../../assets/bg-rice-flour.jpg/'

const Rice = () => {
  return (
    <div>
      <CategoryPage title="Rice & Flour" bgImage={BgRice} categories={['Rice & Flour']}/>
    </div>
  )
}

export default Rice