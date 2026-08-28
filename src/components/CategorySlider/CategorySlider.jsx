import axios from 'axios'
import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import { Swiper } from 'swiper/react';
import { Autoplay } from 'swiper/modules'
import { SwiperSlide } from 'swiper/react'
import 'swiper/css'

export default function CategorySlider() {

  let[category , setCategory] = useState([])

    function getCategory(){
    axios.get('https://ecommerce.routemisr.com/api/v1/categories')
    .then((response) => {
      console.log('Response of categories:', response);
      setCategory(response.data.data)
    })
    .catch((error) => { 
            console.log(error);
    })
  }

  useEffect(() => {
    getCategory()
  }, [])

  return (
    <div className='container my-4'>
      <h4 className='mb-3'>Shop Popular Categories</h4>
      <Swiper
      modules={[Autoplay]}
      spaceBetween={10}
      slidesPerView={4}
      autoplay={{ delay: 2000 }}
      loop={true}
      >
        
        {
        category.map((item) =>{
          return <SwiperSlide>
            <img src={item.image} alt="" className='w-100' style={{height:'150px', objectFit:'cover'}} />
            <p className='text-center mt-2'>{item.name}</p>
          </SwiperSlide>
          
    
  })
}
</Swiper>
        </div>
  )}
