import React, { useState } from "react";
import { FaArrowUp, FaArrowDown } from "react-icons/fa";
import LazyLoader from "./LazyLoader";

function Explore() {
    const [activeIndex, setActiveIndex] = useState(1);

    const toggleAccordion = (index) => {
        setActiveIndex(index === activeIndex ? null : index);
    };

    const getAccordionStyle = (index) => {
        if (activeIndex === index) {
            return { backgroundColor: "#7c517e", color: "white" };
        }
        return {};
    };

    return (
        <div className="pt-80 pb-80">
            <div className="custom-padding xl-screen-padding grid grid-cols-1 md:grid-cols-2 md:gap-16 gap-8 items-center">
                <div className="flex justify-center">
                    <LazyLoader
                        src={require('../../src/assets/images/Infographic.webp')}
                        alt="Gut-brain Axis"
                        placeholder="#f0f0f0"
                        className="rounded-lg"
                    />
                </div>
                <div>
                    <h2 className="text-h2 font-bold mb-5 text-[#2b343b]">How It Works</h2>
                    <div className="space-y-4">
                        <div
                            className="border rounded-lg overflow-hidden"
                            onClick={() => toggleAccordion(1)}
                        >
                            <div
                                style={getAccordionStyle(1)}
                                className="bg-[#f1f1f1] text-[#191919] font-roboto font-semibold px-4 py-3 flex justify-between items-center cursor-pointer"
                            >
                                <span style={{ color: activeIndex === 1 ? "white" : "#191919" }}>Explore</span>
                                {activeIndex === 1 ? <FaArrowUp /> : <FaArrowDown />}
                            </div>
                            {activeIndex === 1 && (
                                <div className="bg-[#f1f1f1] px-4 py-3 text-[#000000] text-p">
                                    Your journey begins with understanding who you are. With a few simple steps, we gather insights about your health, lifestyle, and preferences to paint a complete picture of you.
                                </div>
                            )}
                        </div>
                        <div
                            className="border rounded-lg overflow-hidden"
                            onClick={() => toggleAccordion(2)}
                        >
                            <div
                                style={getAccordionStyle(2)}
                                className="bg-[#f1f1f1] text-[#191919] font-roboto font-semibold px-4 py-3 flex justify-between items-center cursor-pointer"
                            >
                                <span style={{ color: activeIndex === 2 ? "white" : "#191919" }}>Personalize</span>
                                {activeIndex === 2 ? <FaArrowUp /> : <FaArrowDown />}
                            </div>
                            {activeIndex === 2 && (
                                <div className="bg-gray-100 px-4 py-3 text-[#000000] text-p">
                                    We provide personalized recommendations based on your unique data.
                                </div>
                            )}
                        </div>
                        <div
                            className="border rounded-lg overflow-hidden"
                            onClick={() => toggleAccordion(3)}
                        >
                            <div
                                style={getAccordionStyle(3)}
                                className="bg-gray-200 text-[#191919] font-roboto font-semibold px-4 py-3 flex justify-between items-center cursor-pointer"
                            >
                                <span style={{ color: activeIndex === 3 ? "white" : "#191919" }}>Nourish</span>
                                {activeIndex === 3 ? <FaArrowUp /> : <FaArrowDown />}
                            </div>
                            {activeIndex === 3 && (
                                <div className="bg-gray-100 px-4 py-3 text-[#000000] text-p">
                                    Nourish your body with scientifically-backed insights.
                                </div>
                            )}
                        </div>
                        <div
                            className="border rounded-lg overflow-hidden"
                            onClick={() => toggleAccordion(4)}
                        >
                            <div
                                style={getAccordionStyle(4)}
                                className="bg-gray-200 text-[#191919] font-roboto font-semibold px-4 py-3 flex justify-between items-center cursor-pointer"
                            >
                                <span style={{ color: activeIndex === 4 ? "white" : "#191919" }}>Thrive</span>
                                {activeIndex === 4 ? <FaArrowUp /> : <FaArrowDown />}
                            </div>
                            {activeIndex === 4 && (
                                <div className="bg-gray-100 px-4 py-3 text-[#000000] text-p">
                                    Thrive with sustainable changes that improve your well-being.
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Explore;
