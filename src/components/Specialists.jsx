import React from 'react';
import { specialists } from '../assets/constant';

const Specialists = () => {
  return (
    <section className="px-4 sm:px-6 md:px-10 lg:px-28 py-12 sm:py-16 md:py-20">
      <h1 className="capitalize text-[28px] sm:text-[36px] md:text-[42px] lg:text-[48px] font-bold text-[#2e2e2e] text-center sm:text-left">
        our consulting specialists
      </h1>

      <div className="my-6 sm:my-8 md:my-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-10">
          {specialists.map((specialist, index) => (
            <div 
              key={index} 
              className={`border-[1px] rounded-2xl p-4 sm:p-5 md:p-6 border-gray-500 transition-all hover:shadow-lg ${
                index === 1 ? 'bg-blue text-white' : 'text-darkgray'
              }`}
            >
              <img 
                src={specialist.icon} 
                alt={specialist.speciality}
                className="bg-[#E6F5FC] p-3 sm:p-4 md:p-5 rounded-full w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 object-contain mx-auto sm:mx-0" 
              />
              <h2 className="font-bold text-lg sm:text-xl md:text-2xl capitalize my-2 sm:my-3 text-center sm:text-left">
                {specialist.speciality}
              </h2>
              <p className="text-[14px] sm:text-[15px] md:text-[16px] leading-relaxed text-center sm:text-left">
                {specialist.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Specialists;