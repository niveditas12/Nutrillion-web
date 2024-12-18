import React, { useEffect, useRef, useState } from "react";
import LazyLoader from "./LazyLoader";

const PersonalizedNutrition = () => {
    const [isContentVisible, setIsContentVisible] = useState(false);
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setIsContentVisible(true); 
                    }
                });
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
        <div
            ref={sectionRef}
            className="custom-padding pt-80 pb-80 xl-screen-padding relative"
            style={{
                backgroundColor: "#c9beb8", 
            }}
        >
            <div
                className={`w-full text-center mb-8 relative z-10 ${
                    isContentVisible ? "fade-in" : "opacity-0"
                }`}
            >
                <h2 className="text-xl md:text-2xl lg:text-3xl font-bold font-roboto mb-1 mt-4 text-black">
                    Why Personalized Nutrition?
                </h2>
                <p className="text-sm md:text-base text-black font-lato">
                    Because you are unlike anyone else.
                </p>
            </div>

            <div
                className={`w-full mb-6 relative z-10 ${
                    isContentVisible ? "slide-in" : "opacity-0 translate-y-10"
                }`}
            >
                <div className="bg-[rgba(225,232,235,0.7)] text-white p-6 shadow-lg">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div
                            className={`flex flex-col ${
                                isContentVisible ? "slide-left" : "opacity-0 translate-x-10"
                            }`}
                        >
                            <p className="text-md">
                                <span className="text-[#7c517e] font-bold text-h2">
                                    Each body is different
                                </span>
                                <span className="text-[#000000] text-p">
                                    —your metabolism, your sensitivities, your activity levels. So why would a generic diet plan work for you? Instead of following trends, we focus on what truly matters: your body, your goals, your life.
                                </span>
                            </p>
                            <p className="custom-padding-bottom text-[#000000] mt-4 text-p">
                                Whether you're aiming to lose weight, boost your energy, manage a chronic condition, or simply feel better every day, we believe that personalized nutrition is the key to achieving lasting results.
                            </p>
                            <p className="custom-padding-bottom text-[#000000] mt-4 text-p">
                                By understanding your individual needs, we can craft a plan that not only supports your goals but also fits seamlessly into your life.
                            </p>
                        </div>

                        <div
                            className={`flex justify-center items-center ${
                                isContentVisible ? "slide-right" : "opacity-0 translate-x-[-10px]"
                            }`}
                        >
                            <LazyLoader
                                src={require("../../src/assets/images/whypersonalise2.jpg")}
                                alt="Image"
                                placeholder="#f0f0f0"
                                className="w-full h-auto rounded-lg"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PersonalizedNutrition;
