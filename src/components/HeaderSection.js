import React from "react";
import { ImLocation } from "react-icons/im";
import { MdAccessTime, MdOutlineMail } from "react-icons/md";
import { GrFacebookOption } from "react-icons/gr";
import { IoLogoTwitter } from "react-icons/io";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { PiArrowUDownRightThin } from "react-icons/pi";
import { PiArrowUDownLeftThin } from "react-icons/pi";
import '../../src/assets/css/style.css';

const HeaderSection = () => {
    return (
        <>
            <header className="custom-container bg-[#1E2A38] text-white flex flex-col md:flex-row justify-between items-center space-y-2 md:space-y-0">
                <div className="flex flex-col md:flex-row items-center py-2 space-y-2 md:space-y-0 md:space-x-8 flex-1 md:ml-10 lg:ml-16">
                    <div className="flex items-center space-x-1">
                        <span className="text-[#6DBE45]"><ImLocation /></span>
                        <span className="text-xs sm:text-xs font-lato">Address</span>
                    </div>
                    <div className="border-l border-gray-500 h-6 hidden md:block mx-4"></div>
                    <div className="flex items-center space-x-1">
                        <span className="text-[#6DBE45]"><MdAccessTime /></span>
                        <span className="text-xs sm:text-xs font-lato">Mon-Sat: 9am to 6pm</span>
                    </div>
                </div>
                <div className="flex flex-col ml-28 md:flex-row items-center flex-1">
                    <div className="flex items-center space-x-1 mr-4">
                        <span className="text-[#6DBE45]"><MdOutlineMail /></span>
                        <span className="text-xs sm:text-xs font-lato">info@Nutrition.com</span>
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
                        className="bg-[#7c517e] text-white ml-6 text-xs px-6 py-2"
                        style={{ whiteSpace: 'nowrap', display: 'inline-block' }}>
                        BOOK APPOINTMENT
                    </button>

                </div>
            </header>
            <section className="custom-container1 bg-white w-full py-0 flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0 md:space-x-8 relative">
                <div className="text-center relative">
                    <p className="text-black-500 text-xs font-lato font-medium">24/7 Emergency Care</p>
                    <PiArrowUDownRightThin className="absolute transform -translate-x-3/4 translate-y-4 mt-0 md:mt-0 md:bottom-0 w-8 h-16 text-gray-500" />
                    <a href="tel:+919557439399" className="text-[#6DBE45] text-xs font-semibold mt-0 inline-block font-lato">
                        +91 955 743 9399
                    </a>
                </div>
                <div className="text-center">
                    <img
                        src={require('../../src/assets/images/Logo_DP.png')}
                        alt="Nutrition Logo"
                        className="w-[10rem] h-[5rem] mx-auto"
                    />
                </div>
                <div className="text-center relative">
                    <p className="text-black-500 text-xs font-lato font-medium translate-x-6">Request an</p>
                    <a href="#" className="text-[#6DBE45] text-xs font-semibold font-lato transform translate-x-4">
                        Get Consultation
                    </a>
                    <PiArrowUDownLeftThin className="absolute transform translate-x-24 translate-y-3 mt-0 md:mt-0 md:bottom-0 w-8 h-16 text-gray-500" />
                </div>
            </section>
            <div className="w-full max-w-screen-lg mx-auto border-t-2 border-gray-300"></div>

        </>
    );
}

export default HeaderSection;
