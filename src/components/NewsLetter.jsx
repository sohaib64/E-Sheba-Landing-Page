import React from 'react'
import { FaArrowRight } from "react-icons/fa";

const NewsLetter = () => {
  return (
    <section className='px-5 sm:px-10 md:px-20 lg:px-28 py-10 md:py-20'>
        <div className='bg-blue rounded-2xl p-6 sm:p-8 md:p-10'>
            <h1 className='capitalize text-2xl sm:text-3xl md:text-[40px] text-center font-semibold text-white'>
              subscribe to our newsletter
            </h1>
            <div className='flex flex-col sm:flex-row items-center justify-center my-6 md:my-10 gap-4'>
                <input 
                  type="email" 
                  placeholder='Enter your email...' 
                  className='w-full sm:w-[80%] p-3 sm:p-4 rounded-full relative outline-none'
                />
                <span className=" bg-white rounded-full p-3 sm:p-4 text-blue cursor-pointer sm:relative sm:right-0">
                  <FaArrowRight/>
                </span>
            </div>
        </div>
    </section>
  )
}

export default NewsLetter
