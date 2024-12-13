import React from 'react';
import { GrFacebookOption } from "react-icons/gr";
import { FaInstagram } from "react-icons/fa";
import { IoLogoTwitter } from "react-icons/io";
import { FaLinkedinIn } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { TiSocialPinterest } from "react-icons/ti";

const Footer = () => {
    return (
        <>

            <div className="relative custom-padding-top ">
                <img
                    src={require('../../src/assets/images/Last Banner copy.png')}
                    alt="Background Image"
                    className="w-full h-[180px] sm:h-[250px] md:h-[380px]"
                />
                <div className=" custom-padding absolute inset-0 flex items-center ">
                    <div className="text-left text-[#2B343B] max-w-lg">
                        <h2 className="text-xl sm:text-lg md:text-3xl font-bold font-roboto custom-text-space">
                            We don’t just
                            <span className="block sm:inline"> address the problem</span>
                        </h2>
                        <p className="text-lg sm:text-sm md:text-lg font-lato">
                            We uncover its
                            <span className="text-[#8b668d]"> root cause</span>
                            <span className="block sm:inline text-[#8b668d]"> and deliver personalized </span>
                            <span className="block sm:inline text-[#8b668d]">solutions.</span>
                        </p>

                    </div>
                </div>
            </div>
            <footer className="custom-padding custom-padding-top custom-container-text-top bg-gray-100">
                <div className="custom-space mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-8 w-full">
                    <div>
                        <h5 className="font-bold text-lg mb-4 font-lato">Know Us</h5>
                        <ul className="text-[#969696] text-lg sm:text-sm font-roboto grid grid-cols-2 sm:grid-cols-1 gap-2">
                            <li className="mb-1 inline-block w-fit border-b border-[#969696] sm:border-none">About Us</li>
                            <li className="mb-1 inline-block w-fit border-b border-[#969696] sm:border-none">Contact Us</li>
                            <li className="mb-1 inline-block w-fit border-b border-[#969696] sm:border-none">Our Team</li>
                            <li className="mb-1 inline-block w-fit border-b border-[#969696] sm:border-none">Careers</li>
                            <li className="mb-1 inline-block w-fit border-b border-[#969696] sm:border-none">Privacy Policy</li>
                        </ul>
                    </div>
                    <div>
                        <h5 className="font-bold text-lg mb-4 font-lato">Know Us</h5>
                        <ul className="text-[#969696] text-lg sm:text-sm font-roboto grid grid-cols-2 sm:grid-cols-1 gap-2">
                            <li className="mb-1 inline-block w-fit border-b border-[#969696] sm:border-none">About Us</li>
                            <li className="mb-1 inline-block w-fit border-b border-[#969696] sm:border-none">Contact Us</li>
                            <li className="mb-1 inline-block w-fit border-b border-[#969696] sm:border-none">Our Team</li>
                            <li className="mb-1 inline-block w-fit border-b border-[#969696] sm:border-none">Careers</li>
                            <li className="mb-1 inline-block w-fit border-b border-[#969696] sm:border-none">Privacy Policy</li>
                        </ul>
                    </div>
                    <div>
                        <h5 className="font-bold text-lg mb-4 font-lato">Know Us</h5>
                        <ul className="text-[#969696] text-lg sm:text-sm font-roboto grid grid-cols-2 sm:grid-cols-1 gap-2">
                            <li className="mb-1 inline-block w-fit border-b border-[#969696] sm:border-none">About Us</li>
                            <li className="mb-1 inline-block w-fit border-b border-[#969696] sm:border-none">Contact Us</li>
                            <li className="mb-1 inline-block w-fit border-b border-[#969696] sm:border-none">Our Team</li>
                            <li className="mb-1 inline-block w-fit border-b border-[#969696] sm:border-none">Careers</li>
                            <li className="mb-1 inline-block w-fit border-b border-[#969696] sm:border-none">Privacy Policy</li>
                        </ul>
                    </div>
                    <div>
                        <h5 className="font-bold text-lg mb-4 font-lato">Social Links</h5>
                        <ul className="space-y-2 text-gray-600 text-sm font-roboto">
                            <li className="flex space-x-4 md:p-2 pb-3 lg:bg-white">
                                <a href="#" className="text-blue-600 hover:text-blue-800">
                                    <GrFacebookOption className="text-lg" />
                                </a>
                                <a href="#" className="text-pink-600 hover:text-pink-800">
                                    <FaInstagram className="text-lg" />
                                </a>
                                <a href="#" className="text-blue-400 hover:text-blue-600">
                                    <IoLogoTwitter className="text-lg" />
                                </a>
                                <a href="#" className="text-blue-700 hover:text-blue-900">
                                    <FaLinkedinIn className="text-lg" />
                                </a>
                                <a href="#" className="text-red-600 hover:text-red-800">
                                    <FaYoutube className="text-lg" />
                                </a>
                                <a href="#" className="text-blue-700 hover:text-blue-900">
                                    <TiSocialPinterest className="text-lg" />
                                </a>
                            </li>
                            <p className="text-[#969696] mb-4 text-lg sm:text-sm font-roboto">Want Daily dose of health??</p>
                        </ul>
                    </div>
                    <div>
                        <h5 className="font-bold text-lg mb-4 ml-2 font-lato">Download All</h5>
                        <div className="flex flex-row md:flex-col space-y-0 md:space-y-3">
                            <a href="#" target="_blank" rel="noopener noreferrer">
                                <img
                                    src={require('../../src/assets/images/Google play.webp')}
                                    alt="Google Play"
                                    className="w-32 h-auto"
                                />
                            </a>
                            <a href="#" target="_blank" rel="noopener noreferrer">
                                <img
                                    src={require('../../src/assets/images/App Store.webp')}
                                    alt="App Store"
                                    className="w-32 h-auto"
                                />
                            </a>
                        </div>
                    </div>
                </div>
                <div className="custom-space mx-auto grid grid-cols-1 gap-8 text-left md:grid-cols-3 items-center">
                    <div className="flex flex-col items-start md:flex-row md:items-center justify-start space-x-4">
                        <img
                            src={require('../../src/assets/images/imagef.png')}
                            alt="Amity Innovation Incubator"
                            className="w-24 h-auto "
                        />
                        <div className="text-left mt-2 md:mt-0">
                            <h5 className="font-bold text-lg font-roboto">Amity Innovation Incubator</h5>
                            <p className="text-[#969696] text-sm sm:text-xs font-lato">
                                All products displayed on are procured from verified and licensed pharmacies. All labs listed on the platform are accredited.
                            </p>
                        </div>
                    </div>
                    <div className="flex flex-col items-start md:flex-row md:items-center justify-start space-x-4">
                        <img
                            src={require('../../src/assets/images/image-1.png')}
                            alt="FSSAI"
                            className="w-24 h-auto"
                        />
                        <div className="text-left mt-2 md:mt-0">
                            <h5 className="font-bold text-lg font-roboto">FSSAI</h5>
                            <p className="text-[#969696] text-sm sm:text-xs font-lato">
                                Nutrivison Wellness and Genetics Pvt. Ltd is licensed under the FSS Act, 2006, ensuring that all food business operations adhere to stringent safety and quality standards.
                            </p>
                        </div>
                    </div>
                    <div className="flex flex-col items-start md:flex-row md:items-center justify-start space-x-4">
                        <img
                            src={require('../../src/assets/images/image-2.png')}
                            alt="MSME"
                            className="w-24 h-auto"
                        />
                        <div className="text-left mt-2 md:mt-0">
                            <h5 className="font-bold text-lg font-roboto">MSME</h5>
                            <p className="text-[#969696] text-sm sm:text-xs font-lato">
                                All products displayed on are procured from verified and licensed pharmacies. All labs listed on the platform are accredited.
                            </p>
                        </div>
                    </div>
                </div>

                <hr className="border-gray-300" />
                <div className="bg-gray-100 text-center py-8">
                    <p className="text-[#2B343B] text-lg sm:text-sm font-lato">
                        India’s only LegitScript and ISO/IEC 27001:2022 certified online healthcare platform
                    </p>
                </div>
            </footer>
        </>
    );
};

export default Footer;
