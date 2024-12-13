import React, { useState } from 'react';
import { RiArrowDropDownLine, RiSearchLine, RiShoppingCartLine, RiMenuLine, RiCloseLine } from "react-icons/ri";
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [activeLink, setActiveLink] = useState('');
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (link) => {
    setActiveLink(link);
    if (isMobileMenuOpen) {
      setMobileMenuOpen(false);
    }
  };

  return (
    <nav className="custom-padding bg-white border-b shadow-sm sticky top-0 z-50">
      <div className="mx-auto py-2 flex flex-col md:flex-row justify-between items-center">
        <div className="flex items-center justify-between w-full md:w-auto">
          <div className="md:hidden">
            {isMobileMenuOpen ? (
              <RiCloseLine
                onClick={() => setMobileMenuOpen(false)}
                className="text-2xl cursor-pointer"
              />
            ) : (
              <RiMenuLine
                onClick={() => setMobileMenuOpen(true)}
                className="text-2xl cursor-pointer"
              />
            )}
          </div>

          <div className="flex items-center space-x-4">
            <Link to="/" className="flex items-center">
              <img src={require('../../src/assets/images/Nutrillion_logo_No padding.png')}
                alt="Logo" className="h-8 w-auto" />
            </Link>
          </div>
          <div className="flex items-center space-x-4 md:hidden">
            <div className="flex items-center justify-center bg-gray-100 rounded-full w-8 h-8">
              <Link to="#" className="text-gray-700 hover:text-[#6DBE45]">
                <RiSearchLine className="text-lg" />
              </Link>
            </div>
            <div className="flex items-center justify-center bg-gray-100 rounded-full w-8 h-8">
              <Link to="#" className="text-gray-700 hover:text-[#6DBE45]">
                <RiShoppingCartLine className="text-lg" />
              </Link>
            </div>
          </div>
        </div>

        <div className={`${isMobileMenuOpen ? 'block' : 'hidden'} w-full md:flex md:w-auto md:flex-row md:space-x-8 items-center mt-4 md:mt-0`}>

          <Link
            to="/"
            className="font-lato text-sm text-[#6DBE45] font-semibold flex items-center"
            onClick={() => handleLinkClick('home')}
          >
            Home
          </Link>

          <div className="relative">
            <Link
              to="/page"
              className={`font-lato text-sm hover:text-[#6DBE45] ${activeLink === 'pages' ? 'text-[#6DBE45]' : 'text-gray-700'} font-semibold flex items-center`}
              onClick={() => handleLinkClick('pages')}
            >
              Pages <RiArrowDropDownLine className="inline" />
            </Link>
            {/* <div className="absolute left-0 hidden group-hover:block bg-white shadow-lg mt-2 py-2 rounded">
              <Link to="#" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">Subpage 1</Link>
              <Link to="#" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">Subpage 2</Link>
            </div> */}
          </div>

          <div className="relative">
            <Link
              to="/service"
              className={`font-lato text-sm hover:text-[#6DBE45] ${activeLink === 'services' ? 'text-[#6DBE45]' : 'text-gray-700'} font-semibold flex items-center`}
              onClick={() => handleLinkClick('services')}
            >
              Services <RiArrowDropDownLine className="inline" />
            </Link>
            {/* <div className="absolute left-0 hidden group-hover:block bg-white shadow-lg mt-2 py-2 rounded">
              <Link to="/service" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">Service 1</Link>
              <Link to="/service" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">Service 2</Link>
            </div> */}
          </div>
          <div className="relative">
            <Link
              to="/portfolio"
              className={`font-lato text-sm hover:text-[#6DBE45] ${activeLink === 'portfolio' ? 'text-[#6DBE45]' : 'text-gray-700'} font-semibold flex items-center`}
              onClick={() => handleLinkClick('portfolio')}
            >
              Portfolio <RiArrowDropDownLine className="inline" />
            </Link>
            {/* <div className="absolute left-0 hidden group-hover:block bg-white shadow-lg mt-2 py-2 rounded">
              <Link to="/portfolio" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">Project 1</Link>
              <Link to="/portfolio" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">Project 2</Link>
            </div> */}
          </div>

          <div className="relative">
            <Link
              to="/blog"
              className={`font-lato text-sm hover:text-[#6DBE45] ${activeLink === 'blog' ? 'text-[#6DBE45]' : 'text-gray-700'} font-semibold flex items-center`}
              onClick={() => handleLinkClick('blog')}
            >
              Blog <RiArrowDropDownLine className="inline" />
            </Link>
            {/* <div className="absolute left-0 hidden group-hover:block bg-white shadow-lg mt-2 py-2 rounded">
              <Link to="/blog" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">Blog Post 1</Link>
              <Link to="/blog" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">Blog Post 2</Link>
            </div> */}
          </div>

          <div className="relative">
            <Link
              to="/shop"
              className={`font-lato text-sm hover:text-[#6DBE45] ${activeLink === 'shop' ? 'text-[#6DBE45]' : 'text-gray-700'} font-semibold flex items-center`}
              onClick={() => handleLinkClick('shop')}
            >
              Shop <RiArrowDropDownLine className="inline" />
            </Link>
            {/* <div className="absolute left-0 hidden group-hover:block bg-white shadow-lg mt-2 py-2 rounded">
              <Link to="/shop" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">Product 1</Link>
              <Link to="/shop" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">Product 2</Link>
            </div> */}
          </div>
        </div>

        <div className="flex space-x-4 items-center justify-end w-full md:w-auto md:mt-0 hidden md:flex">
          <div className="flex items-center justify-center bg-gray-100 rounded-full w-8 h-8">
            <Link to="#" className="text-gray-700 hover:text-[#6DBE45]">
              <RiSearchLine className="text-lg" />
            </Link>
          </div>
          <div className="flex items-center justify-center bg-gray-100 rounded-full w-8 h-8">
            <Link to="#" className="text-gray-700 hover:text-[#6DBE45]">
              <RiShoppingCartLine className="text-lg" />
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
