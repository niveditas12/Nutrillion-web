import React, { useState, useEffect } from 'react';

const ThriveSection = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [fade, setFade] = useState(false);
    const images = [
        require('../../src/assets/images/Learn to Nourish.webp'),
        require('../../src/assets/images/Where Strength.webp'),
    ];

    const nextSlide = () => {
        setFade(true);
        setTimeout(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
            setFade(false);
        }, 1000);
    };

    const prevSlide = () => {
        setFade(true);
        setTimeout(() => {
            setCurrentIndex((prevIndex) =>
                prevIndex === 0 ? images.length - 1 : prevIndex - 1
            );
            setFade(false);
        }, 1000);
    };

    useEffect(() => {
        const imageInterval = setInterval(nextSlide, 4000);
        return () => clearInterval(imageInterval);
    }, []);

    return (
        <section className="relative custom-space">
            <div className="relative w-full overflow-hidden">
                <img
                    src={images[currentIndex]}
                    alt="Health and Wellness"
                    className={`w-full h-auto object-cover transition-all duration-500 ease-in-out ${fade ? 'fade' : ''}`}
                />
                <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 flex space-x-1">
                    {images.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentIndex(index)}
                            className={`w-2 h-2 rounded-full ${index === currentIndex ? 'bg-[#2B343B]' : 'bg-[#FFFFFF]'}`}
                        />
                    ))}
                </div>

                <div className="custom-containers absolute bottom-1/3 left-0 text-left text-white px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24 z-10">
                    <div className="text-left">
                        <div className="flex flex-col sm:flex-row items-start mb-0">
                            <img
                                src={require('../../src/assets/images/Fav_Icon.png')}
                                alt="Icon"
                                className="w-8 h-24"
                            />
                            <div>
                                {currentIndex === 0 ? (
                                    <>
                                        <h2 className="text-xl sm:text-2xl md:text-2xl text-gray-800 font-lato mt-8 sm:mt-16 block custom-text-space">
                                            Learn to Nourish, Thrive, and Transform!
                                        </h2>
                                        <p className="text-gray-600 text-sm font-lato hidden sm:block custom-text-space">With our Fundamental and Advanced course</p>
                                        <p className="mb-8 hidden sm:block">
                                            <span className="text-black font-lato text-sm font-semibold">Introducing</span>
                                            <span className="text-[#7c517e] font-lato text-sm font-semibold custom-text-space"> Health & Wellness Courses Soon...</span>
                                        </p>
                                    </>
                                ) : (
                                    <>
                                        <h2 className="text-xl sm:text-2xl md:text-2xl text-gray-800 font-roboto mt-8 sm:mt-16 block custom-text-space">
                                            Learn to Nourish, Thrive, and Transform!
                                        </h2>
                                        <p className="text-gray-600 text-sm font-lato hidden sm:block custom-text-space">With our Fundamental and Advanced course</p>
                                        <p className="mb-8 hidden sm:block">
                                            <span className="text-black font-lato text-sm font-semibold">Introducing</span>
                                            <span className="text-[#7c517e] font-lato text-sm font-semibold custom-text-space"> Health & Wellness Courses Soon...</span>
                                        </p>
                                    </>
                                )}
                            </div>
                        </div>
                        <div className="flex flex-col sm:flex-row space-x-0 md:space-y-0 md:space-x-3 sm:ml-8 hidden sm:block">
                            <button className="bg-[#6DBE45] text-white font-lato text-[10px] sm:text-sm px-1 py-0.5 sm:px-6 sm:py-2 rounded-full w-[80px] sm:w-auto">
                                Contact Us
                            </button>
                            <button className="text-black border border-black font-lato text-[10px] sm:text-sm px-1 py-0.5 sm:px-6 sm:py-2 rounded-full w-[80px] sm:w-auto">
                                More About
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ThriveSection;
