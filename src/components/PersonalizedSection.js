import React, { useEffect, useRef, useState } from "react";
import { MdOutlinePhoneInTalk } from "react-icons/md";
import LazyLoader from "./LazyLoader";

const PersonalizedSection = () => {
    const [isFirstSectionVisible, setIsFirstSectionVisible] = useState(false);
    const [isSecondSectionVisible, setIsSecondSectionVisible] = useState(false);

    const firstSectionRef = useRef(null);
    const secondSectionRef = useRef(null);

    useEffect(() => {
        const firstObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setIsFirstSectionVisible(true);
                    }
                });
            },
            {
                threshold: 0.5,
            }
        );

        const secondObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setIsSecondSectionVisible(true);
                    }
                });
            },
            {
                threshold: 0.5,
            }
        );

        if (firstSectionRef.current) {
            firstObserver.observe(firstSectionRef.current);
        }
        if (secondSectionRef.current) {
            secondObserver.observe(secondSectionRef.current);
        }

        return () => {
            if (firstSectionRef.current) {
                firstObserver.unobserve(firstSectionRef.current);
            }
            if (secondSectionRef.current) {
                secondObserver.unobserve(secondSectionRef.current);
            }
        };
    }, []);

    return (
        <div className="custom-padding pt-80 pb-80 xl-screen-padding">
            <div
                ref={firstSectionRef}
                className={`custom-padding-top flex flex-col md:flex-row items-center md:items-center md:justify-between space-y-6 md:space-y-0 bg-white ${isFirstSectionVisible ? "animate-slide-in" : ""
                    }`}
            >
                <div
                    className={`w-full md:w-5/12 ${isFirstSectionVisible ? "slide-left" : ""}`}
                >
                    <LazyLoader
                        src={require("../../src/assets/images/Group 1000005959.png")}
                        alt="Personalized Illustration"
                        placeholder="#f0f0f0"
                        className=""
                    />
                </div>
                <div
                    className={`w-full md:w-8/12 md:pl-6 pt-4 md:pt-0 ${isFirstSectionVisible ? "slide-right" : ""
                        }`}
                >
                    <h2 className="custom-padding-bottom text-[#2b343b] font-bold font-roboto">
                        <span className="typewriter-effect">
                            Your Personalized Path to Wellness
                        </span>
                    </h2>
                    <p className="custom-padding-bottom text-p font-lato text-[#000000]">
                        Welcome to Nutrition—where your health journey becomes personal. At the
                        heart of every journey toward a healthier life is a story—
                        <span className="text-[#7c517e] font-bold">YOUR STORY</span>.
                    </p>
                    <p className="custom-padding-bottom text-p font-lato text-[#000000] ">
                        It's a story about who you are, how you live, and the choices you make. But
                        most importantly, it's about the future you're creating, one where your
                        body feels strong, vibrant, and active.
                    </p>
                    <p className="custom-padding-bottom text-p font-lato text-[#000000] ">
                        At Nutrillion, we believe that true wellness is not a one-size-fits-all
                        approach. That’s why we’re here—to help you write the next chapter of your
                        health journey with personalized nutrition that speaks directly to you.
                    </p>
                    <button className="bg-[#bf9b30] text-white font-semibold text-sm px-4 py-2 rounded transform transition-all duration-300 ease-in-out hover:scale-110 hover:shadow-2xl hover:opacity-90 active:scale-95">
                        Read more
                    </button>
                </div>
            </div>

            <div
                ref={secondSectionRef}
                className={`custom-padding-top flex flex-col md:flex-row md:items-start md:justify-between space-y-6 md:space-y-0 bg-white ${isSecondSectionVisible ? "animate-slide-in" : ""
                    }`}
            >
                <div className={`md:text-left ${isSecondSectionVisible ? "slide-left" : ""}`}>
                    <h2 className="custom-padding-bottom text-[#2b343b] font-bold font-roboto">
                        <span className="typewriter-effect">
                            Your Story Starts Here
                        </span>
                    </h2>

                    <p className="custom-padding-bottom font-lato text-[#000000] text-p">
                        We understand that change can feel challenging, but we also know that when
                        you have the right support and guidance, every step feels easier
                    </p>
                    <p className="custom-padding-bottom font-lato text-[#000000] text-p">
                        <span className="text-[#7c517e] font-bold">Your health is personal</span> —
                        so why should your nutrition be any different?
                    </p>

                    <p className="custom-padding-bottom font-lato text-[#000000] text-p">
                        Take the first step toward a healthier, more vibrant you. Because this
                        isn’t just about food—it’s about creating a future where you feel like the
                        best version of yourself. And that’s a story worth telling!!
                    </p>
                    <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-8">
                        <div className="flex items-center space-x-2 text-center w-full">
                            <img
                                src={require("../../src/assets/images/Vector.png")}
                                alt="Happy Customers"
                                className="w-12 h-auto"
                            />
                            <div>
                                <p className="text-[#2B343B] font-prata font-semibold text-h2">
                                    3000+
                                </p>
                                <p className="text-[#2B343B] font-lato text-p font-semibold md:font-normal">
                                    Personal Consultation
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-2 text-center w-full">
                            <img
                                src={require("../../src/assets/images/Vector-1.png")}
                                alt="Awards & Features"
                                className="w-12 h-auto"
                            />
                            <div>
                                <p className="text-[#2B343B] font-prata font-semibold text-h2">
                                    10+
                                </p>
                                <p className="text-[#2B343B] font-lato text-p font-semibold md:font-normal">
                                    Countries
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center space-x-4 mt-8">
                        <div className="bg-[#bf9b30] p-3 rounded-full text-white">
                            <MdOutlinePhoneInTalk className="w-5 h-5" />
                        </div>

                        <div>
                            <p className="text-p text-[#434343] font-medium">We grow with love</p>
                            <h3 className="text-h1 font-semibold text-[#303030]">
                                Our experts give best health tips
                            </h3>
                        </div>
                    </div>
                </div>
                <div
                    className={`${isSecondSectionVisible ? "slide-right" : ""
                        }`}
                >
                    <LazyLoader
                        src={require("../../src/assets/images/Group 1000005944.png")}
                        alt="Balanced Health Illustration"
                        placeholder="#f0f0f0"
                        className="rounded-lg"
                    />
                </div>
            </div>
        </div>
    );
};

export default PersonalizedSection;
