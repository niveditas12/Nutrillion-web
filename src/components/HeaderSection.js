import React from "react";
import { ImLocation } from "react-icons/im";
import { MdAccessTime, MdOutlineMail } from "react-icons/md";
import { GrFacebookOption } from "react-icons/gr";
import { IoLogoTwitter } from "react-icons/io";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { PiArrowUDownRightThin, PiArrowUDownLeftThin } from "react-icons/pi";
import '../../src/assets/css/style.css';

const HeaderSection = () => {
    return (
        <>
            <header className="custom-container1 bg-[#1E2A38] text-white flex flex-wrap md:flex-nowrap justify-between items-center py-1 px-4 sm:px-6 hidden md:flex sm:flex">
                <div className="flex flex-wrap md:flex-nowrap items-center space-x-4 justify-center md:justify-start w-full md:w-auto">
                    <div className="flex items-center space-x-1">
                        <span className="text-[#6DBE45]"><ImLocation /></span>
                        <span className="text-xs sm:text-sm font-lato">Address</span>
                    </div>
                    <div className="border-l border-gray-500 h-6 hidden md:block mx-4"></div>
                    <div className="flex items-center space-x-1">
                        <span className="text-[#6DBE45]"><MdAccessTime /></span>
                        <span className="text-xs sm:text-sm font-lato">Mon-Sat: 9am to 6pm</span>
                    </div>
                </div>
                <div className="flex flex-wrap md:flex-nowrap items-center justify-center md:justify-end space-x-4 w-full md:w-auto mt-2 md:mt-0">
                    <div className="flex items-center space-x-1">
                        <span className="text-[#6DBE45]"><MdOutlineMail /></span>
                        <span className="text-xs sm:text-sm font-lato">info@Nutrillion.com</span>
                    </div>
                    <div className="border-l border-gray-500 h-6 hidden md:block mx-4"></div>
                    <div className="flex space-x-2">
                        <a href="#" className="text-white text-xs">
                            <GrFacebookOption />
                        </a>
                        <a href="#" className="text-white text-xs">
                            <IoLogoTwitter />
                        </a>
                        <a href="#" className="text-white text-xs">
                            <FaInstagram />
                        </a>
                        <a href="#" className="text-white text-xs">
                            <FaLinkedinIn />
                        </a>
                    </div>
                    <button
                        className="bg-[#7c517e] text-white text-xs px-3 py-1 md:px-6 md:py-2 mt-2 md:mt-0 whitespace-nowrap w-full md:w-auto"
                    >
                        BOOK APPOINTMENT
                    </button>
                </div>
            </header>

            <section className="bg-white w-full py-1 px-1 sm:px-2 lg:px-28 xl:px-28 flex flex-row sm:flex-row justify-between items-center relative">
                <div className="text-center relative flex flex-col items-center w-full sm:w-1/2 md:w-auto">
                    <p className="text-black-500 text-xs font-lato font-medium sm:mb-1 md:mb-2 ml-6 sm:ml-0 whitespace-nowrap">
                        24/7 Emergency Care
                    </p>            <PiArrowUDownRightThin className="absolute left-0 w-6 h-12 text-gray-500 md:left-[-30px] md:w-8 md:h-16 top-[-10px] sm:left-0" />
                    <a href="tel:+919557439399" className="text-[#6DBE45] text-xs font-semibold inline-block font-lato">
                        +91 955 743 9399
                    </a>
                </div>
                <div className="text-center w-full sm:w-auto md:w-1/3 mb-1 sm:mb-0">
                    <img
                        src={require('../../src/assets/images/Nutrillion_logo_No padding.png')}
                        alt="Nutrition Logo"
                        className="w-[6rem] sm:w-[7rem] md:w-[10rem] h-auto mx-auto"
                    />
                </div>
                <div className="text-center relative flex flex-col items-center w-full sm:w-1/2 md:w-auto">
                    <p className="text-black-500 text-xs font-lato font-medium md:ml-8 lg:ml-10 sm:mb-1">Request an</p>
                    <a href="#" className="text-[#6DBE45] text-xs font-semibold font-lato">
                        Get Consultation
                    </a>
                    <PiArrowUDownLeftThin className="absolute right-0 w-6 h-12 text-gray-500 md:right-[-30px] md:w-8 md:h-16 top-[-10px] sm:right-0" />
                </div>
            </section>
            <div className="w-full mt-2 max-w-screen-lg mx-auto border-t-2 border-gray-300"></div>
        </>
    );
}

export default HeaderSection;
