import React, { useState, useEffect } from 'react';
import { FaHeadphonesSimple } from "react-icons/fa6";
import MainBannerImage1 from '../../src/assets/images/Main Banner 3.webp';
import MainBannerImage2 from '../../src/assets/images/Main Banner 2.webp';
import MainBannerImage3 from '../../src/assets/images/Main Banner 1.webp';
import '../../src/assets/css/style.css';
import CustomLine from './CustomLine';

const HomeBanner = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [fade, setFade] = useState(false);
    const images = [MainBannerImage1, MainBannerImage2, MainBannerImage3];

    const [expertIndex, setExpertIndex] = useState(0);
    const [expertFade, setExpertFade] = useState(false);
    const experts = [
        {
            name: "Dr. John Doe",
            title: "Nutrigenomics Expert",
            avatar: require('../../src/assets/images/doctor.png'),
        },
        {
            name: "Dr. Jane Smith",
            title: "Clinical Dietician",
            avatar: require('../../src/assets/images/doctor.png'),
        },
        {
            name: "Dr. Sam Lee",
            title: "Nutrition Specialist",
            avatar: require('../../src/assets/images/doctor.png'),
        },
        {
            name: "Dr. Priya Patel",
            title: "Health & Wellness Expert",
            avatar: require('../../src/assets/images/doctor.png'),
        },
    ];

    const nextSlide = () => {
        setFade(true);
        setTimeout(() => {
            setCurrentIndex((prevIndex) => (prevIndex === images.length - 1 ? 0 : prevIndex + 1));
            setFade(false);
        }, 500);
    };

    const nextExpert = () => {
        setExpertFade(true);
        setTimeout(() => {
            setExpertIndex((prevIndex) => (prevIndex + 1) % experts.length);
            setExpertFade(false);
        }, 1000);
    };

    useEffect(() => {
        const imageInterval = setInterval(nextSlide, 2000);
        return () => clearInterval(imageInterval);
    }, []);

    const handleIndicatorClick = (index) => {
        setCurrentIndex(index);
    };


    return (
        <>
            <section className="relative w-full slideIn px-7 pt-4 sm:pt-0 sm:px-0">
                <div className="relative w-full overflow-hidden">
                    <img
                        className={`w-full h-[28vh] sm:h-auto object-cover transition-all duration-500 ease-in-out transform ${fade ? 'fade' : ''}`}
                        src={images[currentIndex]}
                        alt="Slide"
                    />
                    <div className="custom-containers absolute inset-0 flex flex-col justify-center text-left text-white px-2 sm:px-4 md:px-6 lg:px-8 xl:px-12 2xl:px-16 main-padding-mobile pb-0 sm:pb-0 md:pb-24 lg:pb-24 xl:pb-24">
                        {currentIndex === 0 ? (
                            <>
                                <p className="text-[#7C517E] mb-3 custom-text-space text-xs sm:text-sm font-lato block sm:flex items-center hidden">
                                    <CustomLine />
                                    <span className="ml-2 ">Welcome to Nutrillion</span>
                                </p>
                                <h1 className={`text-lg sm:text-xl md:text-xl lg:text-3xl font-semibold custom-text-space text-black leading-tight font-prata ${fade ? 'fade' : ''} mt-[-5px] sm:mt-[-20px]`}>
                                    Your Genes, Your Gut<br /> Your Health
                                </h1>
                                <hr className="border-t-2 border-[#6DBE45] mb-1 lg:mb-3 w-3/5 sm:w-2/3 md:w-2/5 lg:w-1/3 xl:w-1/4 2xl:w-1/5 hidden sm:block" />
                                <p className="text-[#7C517E] custom-text-space text-xs sm:text-sm mb-0 lg:mb-3 font-lato hidden sm:block">
                                    A Personalized Nutrition Revolution
                                </p>
                            </>
                        ) : currentIndex === 1 ? (
                            <>
                                <p className="text-[#7C517E] text-xs sm:text-sm font-lato block sm:flex items-center hidden">
                                    <span className="ml-2 mt-8"></span>
                                </p>
                                <h1 className={`text-lg sm:text-xl custom-text-space md:text-xl lg:text-3xl  font-semibold text-black leading-tight font-prata ${fade ? 'fade' : ''} mt-[-10px]`}>
                                    Discover a Nutrition Plan<br /> That's Just Right for You
                                </h1>
                                <hr className="border-t-2 border-[#6DBE45] mb-1 lg:mb-3 w-3/5 sm:w-2/3 md:w-2/5 lg:w-1/3 xl:w-1/4 2xl:w-1/5 hidden sm:block" />
                                <p className="text-[#7C517E] custom-text-space text-xs sm:text-sm mb-0 lg:mb-3 font-lato hidden sm:block">
                                    Expert guidance to meet your unique dietary needs.
                                </p>
                            </>
                        ) : (
                            <>
                                <p className="text-[#7C517E] text-xs sm:text-sm font-lato block sm:flex items-center hidden">
                                    <span className="ml-2 mt-8"></span>
                                </p>
                                <h1 className={`text-lg sm:text-xl custom-text-space md:text-xl lg:text-3xl font-semibold text-black leading-tight font-prata ${fade ? 'fade' : ''} mt-[-10px]`}>
                                    Your Path to Vitality<br /> Starts Here
                                </h1>
                                <hr className="border-t-2 border-[#6DBE45] mb-1 lg:mb-3 w-3/5 sm:w-2/3 md:w-2/5 lg:w-1/3 xl:w-1/4 2xl:w-1/5 hidden sm:block" />
                                <p className="text-[#7C517E] text-xs sm:text-sm custom-text-space mb-0 lg:mb-3 font-lato hidden sm:block">
                                    Stay Strong, Stay Healthy - One Supplement at a Time
                                </p>
                            </>
                        )}
                        <div className="flex flex-col md:flex-row space-y-0 md:space-y-0 md:space-x-3">
                            <button className="bg-gray-800 text-white font-lato text-[10px] sm:text-sm px-1 py-0.5 sm:px-6 sm:py-2 rounded-full mb-2 md:mb-0 w-[80px] sm:w-auto">
                                Read More
                            </button>
                            <button className="bg-[#6DBE45] text-white font-lato text-[10px] sm:text-sm px-1 py-0.5 sm:px-6 sm:py-2 rounded-full w-[80px] sm:w-auto">
                                Contact Us
                            </button>
                        </div>
                    </div>
                    <div className="absolute right-4 top-3/4 transform -translate-y-1/2 flex flex-col items-center space-y-2">
                        {images.map((_, index) => (
                            <div
                                key={index}
                                className={`w-1 h-4 sm:h-10 md:h-8 ${currentIndex === index ? 'bg-black' : 'bg-gray-400'} cursor-pointer`}
                                onClick={() => handleIndicatorClick(index)}
                            ></div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="custom-container custom-space grid grid-cols-1 md:grid-cols-12 gap-4 mx-auto max-w-screen-xl pb-16 md:-mt-24 sm:mt-10 z-10 relative mt-5 sm:mt-10 main-padding-mobile">
                <div className="md:col-span-4 bg-purple-900 text-white rounded-t-lg rounded-b-none relative overflow-hidden p-4">
                    <img
                        src={require('../../src/assets/images/blurbg.png')}
                        alt="Call Background"
                        className="absolute inset-0 w-full h-full object-cover opacity-30"
                    />
                    <div className="relative z-10 flex flex-col items-center justify-center h-full text-center">
                        <div className="flex items-center mt-0 justify-center">
                            <FaHeadphonesSimple className="text-3xl mr-2" />
                            <h3 className="text-lg font-semibold font-roboto">Give Us A Call</h3>
                        </div>
                        <p className="text-lg mb-0 font-lato custom-text-space">+91 955 743 9399</p>
                        <p className="text-center custom-text-space font-lato">Take the first step towards a healthy life</p>
                        <button className="bg-[#6DBE45] px-5 mt-4 py-2 font-semibold rounded-full text-white text-xs transform transition-all duration-300 ease-in-out hover:scale-110 hover:shadow-2xl hover:opacity-90 active:scale-95">
                            ENQUIRE TODAY
                        </button>
                    </div>
                </div>
                <div className="custom-containers md:col-span-8 bg-white rounded-lg shadow-lg flex flex-col md:flex-row items-center relative p-4 sm:p-0 md:p-0 lg:p-0 xl:p-0 2xl:p-0">
                    <div className="flex-1 text-left md:text-left">
                        <h3 className={`text-xl font-semibold text-gray-800 custom-text-space mb-2 font-roboto ${expertFade ? 'fade' : ''}`}>
                            Meet our <span className="text-purple-500">passionate experts</span>
                        </h3>
                        <p className="text-gray-600 mb-2 text-sm font-barlow">
                            <span className="text-[#555555]custom-text-space ">We strive to build a healthy you</span><br />
                            <span className="text-[#7C517E] custom-text-space">Qualified Nutrigenomic experts & Dietician.</span>
                        </p>
                        <button className="bg-gradient-to-r from-[#1E88E5] to-[#1565C0] text-white font-semibold text-sm px-4 py-2 rounded mt-6 transform transition-all duration-300 ease-in-out hover:scale-110 hover:shadow-2xl hover:opacity-90 active:scale-95">
                            Talk to Now
                        </button>
                    </div>
                    <div className="flex-1 md:mt-0 md:ml-0 relative hidden md:block">
                        <div className="relative">
                            <img
                                src={experts[expertIndex].avatar}
                                alt={experts[expertIndex].name}
                                className={`w-full h-60 mb-2 object-contain rounded-lg mx-auto md:ml-auto lg:ml-14 xl:ml-20 ${expertFade ? 'fade' : ''}`}
                            />
                        </div>
                    </div>
                    <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-1 md:block hidden">
                        {experts.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => {
                                    setExpertFade(true);
                                    setTimeout(() => {
                                        setExpertIndex(index);
                                        setExpertFade(false);
                                    }, 1000);
                                }}
                                className={`w-2 h-2 rounded-full ${index === expertIndex ? 'bg-[#1E88E5]' : 'bg-gray-400'}`}
                            />
                        ))}
                    </div>
                </div>

                <div className="md:hidden w-full">
                    <div className="carousel flex overflow-x-auto space-x-2">
                        {experts.map((expert, index) => (
                            <div key={index} className="flex-shrink-0 w-1/2 sm:w-72 p-2 flex flex-col items-center justify-center text-center">
                                <div className="bg-white p-4 rounded-lg shadow-lg">
                                    <img
                                        src={expert.avatar}
                                        alt={expert.name}
                                        className="w-28 h-28 object-contain rounded-lg mb-4"
                                    />
                                    <p className="text-sm text-[#555555]">
                                        We strive to build a healthy you
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </section>
        </>
    );
};

export default HomeBanner;
