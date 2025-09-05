import React from "react";
import { FaFacebook } from "react-icons/fa";
import { RiInstagramFill } from "react-icons/ri";
import { FaTwitter } from "react-icons/fa";
import map from "../assets/map.svg";

const Footer = () => {
  return (
    <footer className="px-4 sm:px-6 md:px-10 lg:px-16 xl:px-28 py-12 md:py-16 bg-blue relative">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 lg:gap-16">

        <div className="text-center md:text-left lg:col-span-1">
          <h2 className="text-xl sm:text-2xl text-white font-semibold mb-3 sm:mb-4">E-sheba</h2>
          <p className="text-sm sm:text-[15px] lg:text-[16px] font-normal text-white leading-relaxed mb-4 sm:mb-6 max-w-md mx-auto md:mx-0">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nec risus
            feugiat lectus risus sed ullamcorper. Auctor semper fermentum
            volutpat integer vel. In rhoncus elementum nunc, malesuada mi sed.
            Nibh est sit lobortis id semper.
          </p>
          <div className="flex justify-center md:justify-start text-white">
            <FaFacebook className="text-lg sm:text-xl mr-3 sm:mr-4 hover:text-gray-300 cursor-pointer transition-colors duration-300" />
            <RiInstagramFill className="text-lg sm:text-xl mr-3 sm:mr-4 hover:text-gray-300 cursor-pointer transition-colors duration-300" />
            <FaTwitter className="text-lg sm:text-xl hover:text-gray-300 cursor-pointer transition-colors duration-300" />
          </div>
        </div>

        <div className="text-center md:text-left">
          <h2 className="text-xl sm:text-2xl font-semibold text-white mb-3 sm:mb-4">Useful Links</h2>
          <ul className="space-y-2 sm:space-y-3">
            <li className="text-sm sm:text-[15px] lg:text-[16px] text-white font-normal hover:underline cursor-pointer transition-all duration-300 hover:text-gray-200">
              About Us
            </li>
            <li className="text-sm sm:text-[15px] lg:text-[16px] text-white font-normal hover:underline cursor-pointer transition-all duration-300 hover:text-gray-200">
              Privacy Policy
            </li>
            <li className="text-sm sm:text-[15px] lg:text-[16px] text-white font-normal hover:underline cursor-pointer transition-all duration-300 hover:text-gray-200">
              Our Mission
            </li>
            <li className="text-sm sm:text-[15px] lg:text-[16px] text-white font-normal hover:underline cursor-pointer transition-all duration-300 hover:text-gray-200">
              Our Team
            </li>
          </ul>
        </div>

        {/* Address */}
        <div className="text-center md:text-left md:col-span-2 lg:col-span-1">
          <h2 className="text-xl sm:text-2xl font-semibold text-white mb-3 sm:mb-4">Address</h2>
          <div className="flex justify-center md:justify-start lg:justify-start">
            <div className="w-full max-w-[200px] sm:max-w-[250px] md:max-w-[280px] lg:max-w-[250px]">
              <img
                src={map}
                alt="map location"
                className="w-full h-auto rounded-lg shadow-md object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="w-full border-t border-white/20 mt-8 sm:mt-10 md:mt-12 mb-4 sm:mb-6"></div>

      <div className="text-center py-0">
        <p className="text-sm sm:text-[15px] lg:text-[16px] text-white font-normal">
          ©2024 All Right Reserved
        </p>
      </div>

    </footer>
  );
};

export default Footer;