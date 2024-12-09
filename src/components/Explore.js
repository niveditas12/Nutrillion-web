import React, { useState } from "react";

function Explore() {
    const [activeIndex, setActiveIndex] = useState(0);

    const toggleAccordion = (index) => {
        setActiveIndex(index === activeIndex ? null : index);
    };

    return (
        <div className="custom-padding-top custom-padding-bottom">
            <div className="custom-padding grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                <div className="flex justify-center">
                    <img
                        src={require('../../src/assets/images/Infographic.webp')}
                        alt="Gut-brain Axis"
                        className=" rounded-lg"
                    />
                </div>
                <div>
                    <h2 className="text-2xl md:text-3xl font-bold mb-5 text-[#2b343b]">How It Works</h2>
                    <div className="space-y-4">
                        <div
                            className="border rounded-lg overflow-hidden"
                            onClick={() => toggleAccordion(1)}
                        >
                            <div className="bg-[#7c517e] text-white px-4 py-3 flex justify-between items-center cursor-pointer">
                                <span>Explore</span>
                                <span>{activeIndex === 1 ? "▲" : "▼"}</span>
                            </div>
                            {activeIndex === 1 && (
                                <div className="bg-[#f1f1f1] px-4 py-3 text-[#000000]">
                                    Your journey begins with understanding who you are. With a few simple steps, we gather insights about your health, lifestyle, and preferences to paint a complete picture of you.
                                </div>
                            )}
                        </div>
                        <div
                            className="border rounded-lg overflow-hidden"
                            onClick={() => toggleAccordion(2)}
                        >
                            <div className="bg-[#f1f1f1] text-[#191919] font-roboto font-semibold px-4 py-3 flex justify-between items-center cursor-pointer">
                                <span>Personalize</span>
                                <span>{activeIndex === 2 ? "▲" : "▼"}</span>
                            </div>
                            {activeIndex === 2 && (
                                <div className="bg-gray-100 px-4 py-3 text-gray-700">
                                    We provide personalized recommendations based on your unique
                                    data.
                                </div>
                            )}
                        </div>
                        <div
                            className="border rounded-lg overflow-hidden"
                            onClick={() => toggleAccordion(3)}
                        >
                            <div className="bg-gray-200 text-[#191919] font-roboto font-semibold px-4 py-3 flex justify-between items-center cursor-pointer">
                                <span>Nourish</span>
                                <span>{activeIndex === 3 ? "▲" : "▼"}</span>
                            </div>
                            {activeIndex === 3 && (
                                <div className="bg-gray-100 px-4 py-3 text-gray-700">
                                    Nourish your body with scientifically-backed insights.
                                </div>
                            )}
                        </div>
                        <div
                            className="border rounded-lg overflow-hidden"
                            onClick={() => toggleAccordion(4)}
                        >
                            <div className="bg-gray-200 text-[#191919] font-roboto font-semibold px-4 py-3 flex justify-between items-center cursor-pointer">
                                <span>Thrive</span>
                                <span>{activeIndex === 4 ? "▲" : "▼"}</span>
                            </div>
                            {activeIndex === 4 && (
                                <div className="bg-gray-100 px-4 py-3 text-gray-700">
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
