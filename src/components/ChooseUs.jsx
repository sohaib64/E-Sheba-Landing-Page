import React from 'react'
import surgeryImg from '../assets/surgery.png'
import { chooseUs } from '../assets/constant'
import { SiTicktick } from "react-icons/si";
import { FaArrowRight } from "react-icons/fa";

const ChooseUs = () => {
  return (
    <section className='flex flex-col lg:flex-row gap-6 md:gap-8 lg:gap-10 px-4 sm:px-6 md:px-10 lg:px-16 xl:px-28 pb-12 md:pb-16 lg:pb-20'>
        <div className='w-full lg:w-1/2 flex justify-center lg:justify-start'>
            <img 
                src={surgeryImg} 
                alt="Surgery" 
                className='w-full max-w-sm md:max-w-md lg:max-w-none h-auto object-cover rounded-lg'
            />
        </div>
        <div className='w-full lg:w-1/2'>
            <h1 className='capitalize text-2xl sm:text-3xl md:text-4xl lg:text-[40px] xl:text-[48px] font-bold mb-4 md:mb-5 text-[#2e2e2e] leading-tight'>
                why you choose us?
            </h1>
            <div className=''>
                {
                    chooseUs.map((point, index)=> (
                        <div key={index} className='flex gap-2 md:gap-3 items-start md:items-center mb-2 md:mb-3'>
                            <span className='text-blue mt-1 md:mt-0 flex-shrink-0'>
                                <SiTicktick className='text-sm md:text-base'/>
                            </span>
                            <p className='text-[#163048] text-sm md:text-[15px] lg:text-[16px] leading-relaxed'>
                                {point}
                            </p>
                        </div>
                    ))
                }
                <button className='text-sm md:text-[16px] text-blue flex items-center gap-2 mt-4 md:mt-5 font-medium hover:gap-3 transition-all duration-300 group'>
                    Learn More 
                    <span className='transition-transform duration-300 group-hover:translate-x-1'>
                        <FaArrowRight className='text-xs md:text-sm'/>
                    </span>
                </button>
            </div>
        </div>
    </section>
  )
}

export default ChooseUs