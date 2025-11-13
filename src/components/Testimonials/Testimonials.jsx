import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import Heading from '../Heading/Heading'
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io'
import Customer1 from '../../assets/customer1.png'
import Customer2 from '../../assets/customer2.png'
import Customer3 from '../../assets/customer3.png'
import Customer4 from '../../assets/customer4.png'
import Customer5 from '../../assets/customer5.png'
import 'swiper/css';
import 'swiper/css/navigation';
import {FaStar} from 'react-icons/fa6';




const Testimonials = () => {
  return (
    <section>
      <div className='max-w-[1400px] px-10 mx-auto py-20'>
        <Heading highlight="Customers" heading="Saying" />

        <div className='flex justify-end mt-5 py-5 gap-x-3 '>
          <button className='custom-prev text-2xl text-zinc-800 w-11 h-11 rounded-lg justify-center items-center bg-zinc-100  bg-linear-to-b hover:bg-green-500'>
            <IoIosArrowBack />
          </button>
          <button className='custom-next text-2xl text-zinc-800 w-11 h-11 rounded-lg justify-center items-center bg-zinc-100 bg-linear-to-b hover:bg-green-500'>
            <IoIosArrowForward />
          </button>

        </div>

        <Swiper
          navigation={{
            nextEl: ".custom-next",
            prevEl: ".custom-prev"
          }}
          loop={true}
          breakpoints={{
            640: {slidesPerView:1 , spaceBetween:20, },
            768: {slidesPerView:2 , spaceBetween:20, },
            1024: {slidesPerView:3 , spaceBetween:20, },

          }}
          
          modules={[Navigation]} className="mySwiper">
          {
            review.map(item => {
              return (
                <SwiperSlide className='bg-zinc-100 rounded-xl p-8'>
                  <div className='flex gap-5 items-center '>
                    <div className='w-16 h-16 rounded-full  outline-2 outline-green-500 outline-offset-2  overflow-hidden'>
                      <img src={item.image}  className='w-full h-full '/>
                    </div>
                    <div>
                      <h5 className='text-xl font-bold '>{item.name}</h5>
                      <p className='text-zinc-600'>{item.profession}</p>
                      <span className='flex text-yellow-400 mt-3 text-xl gap-1'>
                        {Array.from({length: item.rating},(_, index)=>(
                        <FaStar />
                      ))}
                      </span>
                    </div>
                  </div>

                  <div className='mt-10 min-h-[15vh]'>
                    <p className='text-zinc-600 '>{item.para}</p>
                  </div>
                </SwiperSlide>
              )
            })
          }
        </Swiper>



      </div>
    </section>
  )
}

export default Testimonials

const review = [
  {
    id: 1,
    name: 'Emily Johnson',
    profession: 'Food Blogger',
    rating: 3,
    para: 'GroFast is my go-to-store for all grocery needs. Their products is always fresh, and the delivery is super fast. Ilove the user-friendly interface and variety of organic options!',
    image: Customer1,
  },
  {
    id: 2,
    name: 'David Smith',
    profession: 'Chef',
    rating: 4,
    para: 'As a chef, quality ingridients are everything. GroFast consistenly delivers the best vegetables, herbs, and pantry staples. Highly recommended!',
    image: Customer2,
  },
  {
    id: 3,
    name: 'Alya Zahra',
    profession: 'Model',
    rating: 3.5,
    para: 'Shopping online with GroFast has saved me so much time. I trust them for my family weekly groceries--always fresh, affordable, and reliable.',
    image: Customer3,
  },
  {
    id: 4,
    name: 'Carlos Mendas',
    profession: 'Firness Coach',
    rating: 4.5,
    para: 'I appreciate the selection of healthy foods and clean-label products. GroFast has been a great partner in my wellness journey!',
    image: Customer4,
  },
  {
    id: 5,
    name: 'Nicolas Marlden',
    profession: 'Nutritionist',
    rating: 4,
    para: 'GroFast offers high-quality groceries at resonable prices. Their organic section is impressive, and their customer service is top-notch.',
    image: Customer5,
  },
]