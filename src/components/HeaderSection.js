import React from "react";
import { ImLocation } from "react-icons/im";
import { MdAccessTime, MdOutlineMail } from "react-icons/md";
import { GrFacebookOption } from "react-icons/gr";
import { IoLogoTwitter } from "react-icons/io";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { PiArrowUDownRightThin, PiArrowUDownLeftThin } from "react-icons/pi";
import '../../src/assets/css/style.css';

const HeaderSection = ({onAppointmentClick}) => {
    return (
        <>
            <header className="custom-padding xl-screen-padding bg-[#1e2a38] text-white flex justify-between items-center  hidden md:flex sm:flex">
                <div className="flex flex-wrap md:flex-nowrap items-center space-x-4 justify-center md:justify-start w-full md:w-auto">
                    {/* <div className="flex items-center space-x-1">
                        <span className="text-[#6DBE45]"><ImLocation /></span>
                        <span className="text-xs sm:text-sm font-lato">Address</span>
                    </div> */}
                    {/* <div className="border-l border-gray-500 h-6 hidden md:block mx-4"></div> */}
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
                    <div className="flex space-x-2">
                        <a href="#" className="text-white text-xs">
                            <GrFacebookOption />
                        </a>
                        {/* <a href="#" className="text-white text-xs">
                            <IoLogoTwitter />
                        </a> */}
                        <a href="#" className="text-white text-xs">
                            <FaInstagram />
                        </a>
                        <a href="#" className="text-white text-xs">
                            <FaLinkedinIn />
                        </a>
                    </div>
                    <button
                        className="bg-[#7c517e] text-white text-xs px-3 py-1 md:px-6 md:py-2 mt-2 md:mt-0 whitespace-nowrap w-full md:w-auto"
                        onClick={onAppointmentClick}
                    >
                        BOOK APPOINTMENT
                    </button>
                </div>
            </header>
        </>
    );
}

export default HeaderSection;
