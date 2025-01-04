import React, { useState, useRef, useEffect } from "react";
import { FaChevronUp, FaChevronDown } from "react-icons/fa";
import LazyLoader from "./LazyLoader";

function Explore() {
    const [activeIndex, setActiveIndex] = useState(1);
    const [isVisible, setIsVisible] = useState(false);

    const sectionRef = useRef(null);

    const toggleAccordion = (index) => {
        setActiveIndex(index === activeIndex ? activeIndex : index);
    };

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setIsVisible(true);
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
        <div className="pt-80 pb-80">
            <div
                ref={sectionRef}
                className={`custom-padding xl-screen-padding explore-screen ${isVisible ? "animate-slide-in" : ""}`}
            >
                <div className={`image flex justify-center ${isVisible ? "slide-left" : ""}`}>
                    <LazyLoader
                        src={require("../../src/assets/images/infographic.png")}
                        alt="Gut-brain Axis"
                        placeholder="#f0f0f0"
                        className="rounded-sm"
                    />
                </div>

                <div className={`text ${isVisible ? "slide-right" : ""}`}>
                    <h2 className="text-h2 font-merriweather font-bold mb-5 text-[#2b343b]">
                        How It Works
                    </h2>
                    <div className="space-y-4">
                        {[1, 2, 3, 4].map((index) => (
                            <div
                                key={index}
                                className="border border-gray-300 rounded-lg overflow-hidden cs_accordians transform transition-all duration-300 hover:shadow-md hover:border-gray-400"
                                onClick={() => toggleAccordion(index)}
                            >
                                <div
                                    style={{
                                        background: activeIndex === index
                                            ? "linear-gradient(119deg,#bd992e 17.16%, #9a7710 89.78%)"
                                            : "white",
                                        color: activeIndex === index ? "white" : "#191919"
                                    }}
                                    className="cs_accordians font-merriweather font-semibold px-4 py-3 flex justify-between items-center cursor-pointer"
                                >
                                    <span
                                        style={{
                                            color: activeIndex === index ? "white" : "#191919"
                                        }}
                                    >
                                        {index === 1 ? "Explore" : index === 2 ? "Personalize" : index === 3 ? "Nourish" : "Thrive"}
                                    </span>
                                    {activeIndex === index ? <FaChevronUp /> : <FaChevronDown />}
                                </div>
                                {activeIndex === index && (
                                    <div className="bg-gray-100 px-4 py-3 text-[#000000] text-p">
                                        {index === 1 && "Your journey begins with understanding who you are. With a few simple steps, we gather insights about your health, lifestyle, and preferences to paint a complete picture of you."}
                                        {index === 2 && "We provide personalized recommendations based on your unique data."}
                                        {index === 3 && "We provide Nourish recommendations based on your unique data."}
                                        {index === 4 && "We provide Thrive recommendations based on your unique data."}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Explore;
