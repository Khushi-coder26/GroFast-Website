import React from 'react'
import Grocery from '../../assets/grocery1.png'
import Button from '../Button/Button'

const Hero = () => {
    return (
        <section>
            <div className='min-h-screen  max-w-[1400px]  mx-auto px-10 flex md:flex-row flex-col items-center md:pt-25  pt-35'>

                {/* Hero Content */}
                <div className='flex-1 '>
                    <span className='bg-green-100 text-green-700 text-lg px-5 py-2 rounded-full'>Export Best Quality...</span>
                    <h1 className='md:text-7xl/20 text-5xl/14 font-bold mt-4'>
                        Tasty Organic <span className='text-green-600'>Fruits</span> & <span className='text-green-600'>Veggies</span> <br />In Your City
                    </h1>
                    <p className='text-zinc-600 md:text-lg text-md max-w-[530px] mt-10 mb-10'>
                        Bred for a high content of beneficial substances. Our products are a fresh and healthy.
                    </p>

                    <Button content="Shop Now" />
                </div>

                {/* Hero Image */}
                <div className='flex-1'>
                    <img src={Grocery} alt="Website Image" />
                </div>
            </div>
        </section>
    )
}

export default Hero