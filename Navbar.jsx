import React, { useState } from 'react';
import { FaBars, FaTimes, FaRegThumbsUp } from 'react-icons/fa';
import { Link } from 'react-router-dom'; // Assuming you're using React Router

const Navbar = () => {
  const [nav, setNav] = useState(false);
  const handleClick = () => setNav(!nav);

  return (
    <nav className="sticky top-0 w-full h-[80px] flex justify-between items-center px-4 md:px-12 bg-white/95 backdrop-blur-md text-gray-800 z-[1000] shadow-sm">
      
      {/* 1. Logo Section */}
      <div className="flex items-center gap-2 cursor-pointer z-[1001]">
        <div className="bg-blue-600 p-2 rounded-lg text-white">
          <FaRegThumbsUp size={22} />
        </div>
        <h1 className="text-xl md:text-2xl font-black tracking-tighter">
          EASY<span className="text-blue-600">OPTION</span>
        </h1>
      </div>

      {/* 2. Desktop Menu */}
      <ul className="hidden md:flex gap-8 font-bold text-sm uppercase tracking-widest">
        <li className="hover:text-blue-600 cursor-pointer transition-all duration-300">Home</li>
        <li className="hover:text-blue-600 cursor-pointer transition-all duration-300">Services</li>
        <li className="hover:text-blue-600 cursor-pointer transition-all duration-300">How it works</li>
        <li className="text-blue-600 hover:text-blue-800 cursor-pointer transition-all duration-300">Become a Pro</li>
      </ul>

      {/* 3. Desktop Auth Buttons */}
      <div className="hidden md:flex items-center gap-4">
        <button className="font-bold text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">Login</button>
        <button className="bg-gray-900 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-blue-600 transition-all shadow-md active:scale-95 cursor-pointer">
          Sign Up
        </button>
      </div>

      {/* 4. Hamburger Icon */}
      <div onClick={handleClick} className="md:hidden z-[1001] cursor-pointer text-gray-800 p-2">
        {!nav ? <FaBars size={24} /> : <FaTimes size={24} />}
      </div>

      {/* 5. Mobile Menu Overlay (Smooth Slide-in) */}
      <div
        className={`fixed top-0 left-0 w-full h-screen bg-white transition-transform duration-500 ease-in-out z-[1000] flex flex-col items-center justify-center ${
          nav ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <ul className="flex flex-col items-center gap-8 w-full px-10">
          <li className="text-2xl font-black hover:text-blue-600" onClick={handleClick}>Home</li>
          <li className="text-2xl font-black hover:text-blue-600" onClick={handleClick}>Services</li>
          <li className="text-2xl font-black hover:text-blue-600" onClick={handleClick}>Become a Pro</li>
          
          <div className="flex flex-col gap-4 w-full mt-6">
            <button className="w-full bg-gray-100 text-gray-800 py-4 rounded-2xl font-bold text-lg active:scale-95 transition-transform" onClick={handleClick}>
              Login
            </button>
            <button className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold text-lg shadow-lg active:scale-95 transition-transform" onClick={handleClick}>
              Sign Up
            </button>
          </div>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
