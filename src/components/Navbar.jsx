import React, { useState } from 'react';
import logo from '../assets/logo.svg';
import { RiMenu3Line, RiCloseLine } from "react-icons/ri";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="flex py-4 md:py-5 px-4 sm:px-6 md:px-10 lg:px-28 items-center justify-between bg-hero_bg relative z-50">
      <div className="flex-shrink-0">
        <img src={logo} alt="Logo" className="h-6 sm:h-8 md:h-10 lg:h-8" />
      </div>
      <div className="lg:hidden text-2xl cursor-pointer z-60 relative" onClick={toggleMenu}>
        {menuOpen ? <RiCloseLine className="text-darkgray" /> : <RiMenu3Line className="text-darkgray" />}
      </div>
      <ul
        className={`${
          menuOpen ? 'flex' : 'hidden'
        } lg:flex flex-col lg:flex-row absolute lg:static top-full left-0 w-full lg:w-auto bg-white lg:bg-transparent shadow-lg lg:shadow-none border-t lg:border-none lg:space-x-6 xl:space-x-8 transition-all duration-300 ease-in-out z-40`}
      >
        <li className="py-3 px-6 lg:py-0 lg:px-0 border-b lg:border-none hover:bg-gray-50 lg:hover:bg-transparent">
          <a 
            href="#" 
            className="text-base lg:text-lg text-darkgray hover:text-blue transition-colors block w-full"
            onClick={closeMenu}
          >
            Home
          </a>
        </li>
        <li className="py-3 px-6 lg:py-0 lg:px-0 border-b lg:border-none hover:bg-gray-50 lg:hover:bg-transparent">
          <a 
            href="#" 
            className="text-base lg:text-lg text-darkgray hover:text-blue transition-colors block w-full"
            onClick={closeMenu}
          >
            About
          </a>
        </li>
        <li className="py-3 px-6 lg:py-0 lg:px-0 border-b lg:border-none hover:bg-gray-50 lg:hover:bg-transparent">
          <a 
            href="#" 
            className="text-base lg:text-lg text-darkgray hover:text-blue transition-colors block w-full"
            onClick={closeMenu}
          >
            Application
          </a>
        </li>
        <li className="py-3 px-6 lg:py-0 lg:px-0 hover:bg-gray-50 lg:hover:bg-transparent">
          <a 
            href="#" 
            className="text-base lg:text-lg text-darkgray hover:text-blue transition-colors block w-full"
            onClick={closeMenu}
          >
            History
          </a>
        </li>
        <li className="lg:hidden p-4 border-t">
          <div className="flex flex-col space-y-3">
            <button 
              className="border border-blue rounded-full py-2 px-6 text-blue text-base font-semibold hover:bg-blue hover:text-white transition-colors w-full"
              onClick={closeMenu}
            >
              Log in
            </button>
            <button 
              className="bg-blue rounded-full py-2 px-6 text-white text-base font-semibold hover:bg-blue-700 transition-colors w-full"
              onClick={closeMenu}
            >
              Sign up
            </button>
          </div>
        </li>
      </ul>
      <div className="hidden lg:flex gap-3 items-center flex-shrink-0">
        <button className="border border-blue rounded-full py-2 px-4 xl:px-5 text-blue text-base xl:text-lg font-semibold hover:bg-blue hover:text-white transition-colors whitespace-nowrap">
          Log in
        </button>
        <button className="bg-blue rounded-full py-2 px-4 xl:px-5 text-white text-base xl:text-lg font-semibold hover:bg-blue-700 transition-colors whitespace-nowrap">
          Sign up
        </button>
      </div>
      {menuOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black bg-opacity-20 z-30"
          onClick={closeMenu}
        ></div>
      )}
    </nav>
  );
};

export default Navbar;