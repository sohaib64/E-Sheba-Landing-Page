import React from "react";
import review1 from "../assets/reviews/Ellipse 7.svg";
import review2 from "../assets/reviews/Ellipse 8.svg";
import review3 from "../assets/reviews/Ellipse 9.svg";
import review4 from "../assets/reviews/Ellipse 10.svg";
import review5 from "../assets/reviews/Ellipse 11.svg";
import review6 from "../assets/reviews/Ellipse 12.svg";
import jane from '../assets/jane_cooper.svg'
import fivestar from '../assets/Star 5.svg'

const AboutUs = () => {
  return (
    <section className="px-4 sm:px-6 md:px-10 lg:px-16 xl:px-28 py-12 md:py-16 lg:py-20 bg-hero_bg flex flex-col lg:flex-row items-center gap-8 md:gap-12 lg:gap-16 xl:gap-20">
      <div className="w-full lg:w-1/2">
        <h1 className="capitalize text-2xl sm:text-3xl md:text-4xl lg:text-[40px] xl:text-[48px] font-bold text-[#2e2e2e] text-center lg:text-left leading-tight">
          What <span className="text-blue">Our Member's</span> <br className="hidden sm:block" /> Saying About Us
        </h1>

        <p className="text-[#163048] text-sm sm:text-base lg:text-[16px] my-4 md:my-6 text-center lg:text-left leading-relaxed max-w-lg mx-auto lg:mx-0">
          Team of expert specialists dedicated to providing personalized, 
          comprehensive care across a range of health and wellness services, 
          ensuring your well-being is our top priority.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mt-6 md:mt-8">

          <div className="flex -space-x-3 sm:-space-x-4">
            <img src={review1} alt="Review 1" className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-white shadow-sm" />
            <img src={review2} alt="Review 2" className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-white shadow-sm" />
            <img src={review3} alt="Review 3" className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-white shadow-sm" />
            <img src={review4} alt="Review 4" className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-white shadow-sm" />
            <img src={review5} alt="Review 5" className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-white shadow-sm" />
            <img src={review6} alt="Review 6" className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-white shadow-sm" />
          </div>

          <p className="text-sm sm:text-[16px] font-semibold text-[#2E2E2E]">100+ Reviews</p>
        </div>
      </div>

      <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
        <div className="bg-white p-4 sm:p-6 lg:p-8 rounded-xl md:rounded-2xl border border-gray-300 shadow-sm w-full max-w-sm sm:max-w-md lg:max-w-lg">

          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 sm:gap-4">

            <div className="flex items-center gap-3 sm:gap-4">
              <img src={jane} alt="Jane Cooper" className="w-10 h-10 sm:w-12 sm:h-12 rounded-full flex-shrink-0" />
              <div>
                <h1 className="text-sm sm:text-[16px] text-[#2e2e2e] font-semibold">Jane Cooper</h1>
                <p className="text-xs sm:text-sm text-gray-500">12/4/17</p>
              </div>
            </div>

            <div className="flex gap-1 justify-center sm:justify-start">
              <img src={fivestar} alt="5 star rating" className="w-4 h-4 sm:w-5 sm:h-5" />
              <img src={fivestar} alt="5 star rating" className="w-4 h-4 sm:w-5 sm:h-5" />
              <img src={fivestar} alt="5 star rating" className="w-4 h-4 sm:w-5 sm:h-5" />
              <img src={fivestar} alt="5 star rating" className="w-4 h-4 sm:w-5 sm:h-5" />
              <img src={fivestar} alt="5 star rating" className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
          </div>

          <p className="text-[#163048] text-sm sm:text-[15px] lg:text-[16px] leading-relaxed mt-3 sm:mt-4">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sem velit
            viverra amet faucibus. Lorem ipsum dolor sit amet, consectetur
            adipiscing elit. Sem velit viverra amet faucibus. Lorem ipsum dolor
            sit amet, consectetur adipiscing elit. Sem velit viverra amet
            faucibus.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;