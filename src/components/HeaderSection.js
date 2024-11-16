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
            <header className="custom-container1 bg-[#1E2A38] text-white flex flex-col md:flex-row justify-between items-center py-1 px-4 sm:px-6">
                <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-8 flex-1">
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
                <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-8 flex-1 justify-between">
                    <div className="flex items-center space-x-1">
                        <span className="text-[#6DBE45]"><MdOutlineMail /></span>
                        <span className="text-xs sm:text-sm font-lato">info@Nutrition.com</span>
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
                        className="bg-[#7c517e] text-white text-xs px-3 py-1 md:px-6 md:py-2 mt-2 md:mt-0 whitespace-nowrap"
                    >
                        BOOK APPOINTMENT
                    </button>
                </div>
            </header>

            <section className="custom-container1 bg-white w-full py-1 px-2 sm:px-4 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 md:space-x-8 relative">
                <div className="text-center relative flex flex-col items-center w-full sm:w-1/2 md:w-auto">
                    <p className="text-black-500 text-xs font-lato font-medium">24/7 Emergency Care</p>
                    <PiArrowUDownRightThin className="absolute -left-6 w-6 h-12 text-gray-500 md:w-8 md:h-16 top-[-15px]" />
                    <a href="tel:+919557439399" className="text-[#6DBE45] text-xs font-semibold inline-block font-lato">
                        +91 955 743 9399
                    </a>
                </div>

                <div className="text-center w-full sm:w-auto">
                    <img
                        src={require('../../src/assets/images/Nutrillion_logo_No padding.png')}
                        alt="Nutrition Logo"
                        className="w-[7rem] sm:w-[8rem] md:w-[10rem] h-auto mx-auto"
                    />
                </div>

                <div className="text-center relative flex flex-col items-center w-full sm:w-1/2 md:w-auto">
                    <p className="text-black-500 text-xs font-lato font-medium md:ml-8 lg:ml-10">Request an</p>
                    <a href="#" className="text-[#6DBE45] text-xs font-semibold font-lato">
                        Get Consultation
                    </a>
                    <PiArrowUDownLeftThin className="absolute -right-7 w-6 h-12 text-gray-500 md:w-8 md:h-16 top-[-15px]" />
                </div>
            </section>

            <div className="w-full mt-4 max-w-screen-lg mx-auto border-t-2 border-gray-300"></div>
        </>
    );
}

export default HeaderSection;
