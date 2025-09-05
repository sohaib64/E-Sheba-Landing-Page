import React from 'react'
import { FaArrowRight } from "react-icons/fa";
import futureHealth from '../assets/future_health.png'

const FutureHealth = () => {
  return (
    <section className="px-4 sm:px-6 md:px-10 lg:px-16 xl:px-28 py-12 md:py-16 lg:py-20 flex flex-col lg:flex-row items-center gap-8 md:gap-12 lg:gap-16 xl:gap-20">

      <div className="w-full lg:w-1/2">
        <h1 className="capitalize text-center lg:text-left text-2xl sm:text-3xl md:text-4xl lg:text-[42px] xl:text-[48px] font-bold text-[#2e2e2e] leading-tight">
          The future <br className="hidden sm:block" /> 
          of <span className="text-blue">quality health</span>
        </h1>
        <p className="text-[#163048] text-center lg:text-left text-sm sm:text-base lg:text-[16px] my-4 md:my-6 leading-relaxed max-w-lg mx-auto lg:mx-0">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci soluta dolorem, mollitia voluptatem aliquam placeat illum, fugit blanditiis libero commodi nisi dolore dicta quasi veritatis quisquam magnam in culpa ea!
        </p>
        <p className="text-[#163048] text-center lg:text-left text-sm sm:text-base lg:text-[16px] my-4 md:my-6 leading-relaxed max-w-lg mx-auto lg:mx-0">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci soluta dolorem, mollitia voluptatem aliquam placeat illum, fugit blanditiis libero commodi nisi dolore dicta quasi veritatis quisquam magnam in culpa ea!
        </p>
        <div className="flex justify-center lg:justify-start">
          <button className="text-sm sm:text-base lg:text-[16px] text-blue flex items-center gap-2 mt-4 md:mt-5 font-medium hover:gap-3 transition-all duration-300 group">
            Learn More 
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              <FaArrowRight className="text-xs sm:text-sm" />
            </span>
          </button>
        </div>
      </div>

      <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
        <img 
          src={futureHealth} 
          alt="Future of quality health" 
          className="w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-none h-auto object-cover rounded-lg" 
        />
      </div>
    </section>
  )
}

export default FutureHealth