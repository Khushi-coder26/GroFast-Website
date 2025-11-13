import React from 'react'
import CategoryPage from '../CategoryPage/CategoryPage/'
import BgPulses from '../../assets/bg-pulses.jpg/'

const Pulses = () => {
  return (
    <div>
      <CategoryPage title="Rice & Flour" bgImage={BgPulses} categories={['Pulses']} />
    </div>
  )
}

export default Pulses