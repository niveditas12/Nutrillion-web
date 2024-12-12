import React from "react";

const PersonalizedCarausel = () => {
    return (
        <div className="relative custom-padding-bottom">
            <div className="relative">
                <img
                    src={require('../../src/assets/images/Red one in Blue.png')}
                    alt="Nutrition"
                    className="custom-padding-top w-full h-[180px] sm:h-auto md:h-[350px] lg:h-[400px] object-cover"
                />
                <div className="custom-padding absolute top-0 left-0 right-0 bottom-0 text-white z-10 flex flex-col justify-center sm:items-start  px-4">
                    <h1 className="custom-padding-bottom sm:pb-0 text-lg sm:text-2xl md:text-3xl font-semibold mt-12 sm:mt-0 md:mt-0 font-roboto  sm:text-left">
                        <span className="block sm:inline">A Personalized </span>
                        <span className="block sm:inline">Approach to </span>
                        <span className="block sm:inline">Nutrition</span>
                    </h1>

                    <p className="text-base sm:text-md md:text-md font-lato hidden sm:block text-center sm:text-left">
                        Imagine waking up each day knowing that the food you eat is perfectly <br /> aligned with your body’s unique needs.
                    </p>
                    <p className="custom-padding-bottom hidden sm:block text-center sm:text-left">
                        It's not a dream—it’s possible with personalized nutrition. Our team of <br /> experts is here to guide you every step of the way.
                    </p>
                    <p className="custom-padding-bottom hidden sm:block text-center sm:text-left">
                        From understanding your specific nutritional requirements to tailoring a plan <br /> that fits your lifestyle,
                        we provide a roadmap that’s as unique as you are.
                    </p>
                    <p className="hidden sm:block text-center sm:text-left">
                        No more guesswork. No more confusion. Just simple, science-backed <br />
                        nutrition designed with your health, goals, and life in mind.
                    </p>
                </div>
            </div>
            <div className="custom-padding-top custom-padding-bottom custom-padding flex flex-col sm:flex-row justify-start sm:justify-center items-start sm:items-center gap-8 main-padding-mobile sm:main-padding-mobile">
                <div className="bg-[#d3ebc7] p-6 sm:p-4 rounded-lg shadow-[4px_4px_10px_#00000050] text-center flex flex-col items-center min-h-[320px] justify-center w-full sm:w-[32%]">
                    <img
                        src={require('../../src/assets/images/image.png')}
                        alt="Personalized Approach"
                        className="mb-4 w-16 h-16 sm:w-12 sm:h-12"
                    />
                    <h2
                        className="font-semibold text-lg text-black font-roboto sm:text-base"
                        style={{ textShadow: '2px 2px 4px rgba(0, 0, 0, 0.2)' }}
                    >
                        PERSONALIZED APPROACH
                    </h2>
                    <p className="text-xl mt-2 text-black font-lato sm:text-sm"
                        style={{ textShadow: '2px 2px 4px rgba(0, 0, 0, 0.2)' }}
                    >
                        Nutritional plan that fits<br /> your lifestyle
                    </p>
                </div>
                <div className="bg-white border-[rgb(180,180,180)] p-6 sm:p-4 rounded-lg shadow-[4px_4px_10px_#00000050] text-center flex flex-col items-center min-h-[320px] justify-center w-full sm:w-[32%]">
                    <div className="bg-[#0a4d3c] p-2 rounded-full mb-4">
                        <img
                            src={require('../../src/assets/images/image 20.png')}
                            alt="Nutrigenomics Experts"
                            className="w-16 h-16 sm:w-12 sm:h-12 rounded-full"
                        />
                    </div>
                    <h2 className="font-semibold text-lg font-roboto sm:text-base"
                        style={{ textShadow: '2px 2px 4px rgba(0, 0, 0, 0.2)' }}
                    >
                        QUALIFIED NUTRIGENOMICS <br />EXPERTS AND DIETITIAN
                    </h2>
                    <p className="text-xl mt-2 font-lato sm:text-xs"
                        style={{ textShadow: '2px 2px 4px rgba(0, 0, 0, 0.2)' }}
                    >
                        Experience expert guidance<br /> that supports your journey of<br /> growth
                    </p>
                </div>

                <div className="bg-[#d3ebc7] p-6 sm:p-4 rounded-lg shadow-[4px_4px_10px_#00000050] text-center flex flex-col items-center min-h-[320px] justify-center w-full sm:w-[32%]">
                    <img
                        src={require('../../src/assets/images/image 21.png')}
                        alt="Personalized Approach"
                        className="mb-4 w-16 h-16 sm:w-12 sm:h-12"
                    />
                    <h2 className="font-semibold text-lg text-black font-roboto sm:text-base"
                        style={{ textShadow: '2px 2px 4px rgba(0, 0, 0, 0.2)' }}
                    >
                        ONLINE CONSULTATION
                    </h2>
                    <p className="text-xl mt-2 text-black font-lato sm:text-xs"
                        style={{ textShadow: '2px 2px 4px rgba(0, 0, 0, 0.2)' }}
                    >
                        Friendly 24/7 customer <br /> support
                    </p>
                </div>
            </div>

        </div>
    );
};

export default PersonalizedCarausel;
