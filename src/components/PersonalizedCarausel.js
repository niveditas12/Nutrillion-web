import React, { useEffect, useRef, useState } from "react";
import '../assets/css/style.css';

const PersonalizedCarausel = () => {
    const sectionRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.5 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
            }
        };
    }, []);

    return (
        <div>
            <div ref={sectionRef} className={`background-image ${isVisible ? "zoom-in-out" : ""}`}>
                <div className="relative custom-padding pt-80 pb-80 xl-screen-padding text-white flex sm:items-start">
                    <div className="sm:text-left">
                        <h1 className="font-semibold font-roboto sm:text-left custom-padding-bottom">
                            <span className="text-h2 custom-padding-bottom">A Personalized Approach to Nutrition</span>
                        </h1>
                        <p className="font-lato text-p text-center sm:text-left">
                            Imagine waking up each day knowing that the food you eat is perfectly <br /> aligned with your body’s unique needs.
                        </p>
                        <p className="text-p text-center sm:text-left custom-padding-bottom">
                            It's not a dream—it’s possible with personalized nutrition. Our team of <br /> experts is here to guide you every step of the way.
                        </p>
                        <p className="text-p text-center sm:text-left custom-padding-bottom">
                            From understanding your specific nutritional requirements to tailoring a plan <br /> that fits your lifestyle, we provide a roadmap that’s as unique as you are.
                        </p>
                        <p className="text-center text-p sm:text-left">
                            No more guesswork. No more confusion. Just simple, science-backed <br /> nutrition designed with your health, goals, and life in mind.
                        </p>
                    </div>
                </div>
            </div>

            <div className="pb-80 pt-80 custom-padding xl-screen-padding flex flex-col sm:flex-row justify-start sm:justify-center items-start sm:items-center gap-8 main-padding-mobile sm:main-padding-mobile">
                <div className="bg-[#d9cec6] p-6 sm:p-4 rounded-lg shadow-[4px_4px_10px_#00000050] text-center flex flex-col items-center min-h-[320px] justify-center w-full sm:w-[32%]">
                    <img
                        src={require('../../src/assets/images/image.png')}
                        alt="Personalized Approach"
                        className="mb-4 w-16 h-16 sm:w-12 sm:h-12"
                    />
                    <h2
                        className="font-semibold text-h2-center text-black font-roboto sm:text-base"
                    >
                        PERSONALIZED APPROACH
                    </h2>
                    <p className="  mt-2 text-black font-lato text-p-center"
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
                    <h2 className="font-semibold text-h2-center font-roboto sm:text-base"
                    >
                        QUALIFIED NUTRIGENOMICS <br />EXPERTS AND DIETITIAN
                    </h2>
                    <p className="mt-2 font-lato text-p-center"
                    >
                        Experience expert guidance<br /> that supports your journey of<br /> growth
                    </p>
                </div>

                <div className="bg-[#d9cec6] p-6 sm:p-4 rounded-lg shadow-[4px_4px_10px_#00000050] text-center flex flex-col items-center min-h-[320px] justify-center w-full sm:w-[32%]">
                    <img
                        src={require('../../src/assets/images/image 21.png')}
                        alt="Personalized Approach"
                        className="mb-4 w-16 h-16 sm:w-12 sm:h-12"
                    />
                    <h2 className="font-semibold text-h2-center text-black font-roboto sm:text-base"
                    >
                        ONLINE CONSULTATION
                    </h2>
                    <p className=" text-p-center mt-2 text-black font-lato "
                    >
                        Friendly 24/7 customer <br /> support
                    </p>
                </div>
            </div>
        </div>
    );
};

export default PersonalizedCarausel;
