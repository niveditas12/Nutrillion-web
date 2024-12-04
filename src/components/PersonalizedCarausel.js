import React from "react";

const PersonalizedCarausel = () => {
    return (
        <div className="relative">
            <div className="relative">
                <img
                    src={require('../../src/assets/images/Red one in Blue.png')}
                    alt="Nutrition"
                    className="custom-padding-top w-full h-auto"
                />
                <div className="custom-padding absolute top-0 left-0 right-0 bottom-0 text-white z-10 flex flex-col justify-center">
                    <h1 className="custom-padding-bottom text-xl sm:text-2xl md:text-3xl font-semibold mt-16">
                        A Personalized Approach to Nutrition
                    </h1>
                    <p className="custom-padding-bottom text-base sm:text-lg md:text-md mt-4 ">
                        Imagine waking up each day knowing that the food you eat is perfectly <br /> aligned with your body’s unique needs.
                        <br />
                        It's not a dream—it’s possible with personalized nutrition. Our team of <br /> experts is here to guide you every step of the way.
                        <br />
                        From understanding your specific nutritional requirements to tailoring a plan <br /> that fits your lifestyle,
                        we provide a roadmap that’s as unique as you are.
                        <br />
                        No more guesswork. No more confusion. Just simple, science-backed <br />
                        nutrition designed with your health, goals, and life in mind.
                    </p>
                </div>
            </div>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-8 mt-8 px-4">
                <div className="bg-[#d3ebc7] p-6 rounded-md shadow-md text-center flex flex-col items-center min-h-[300px] justify-start">
                    <img src={require('../../src/assets/images/image.png')} alt="Personalized Approach" className="mb-4 w-12 h-12" />
                    <h2 className="font-semibold text-lg text-black">PERSONALIZED APPROACH</h2>
                    <p className="text-sm mt-2 text-black">Nutritional plan that fits<br /> your lifestyle</p>
                </div>
                <div className="bg-white border-2 border-[rgb(180,180,180)] p-6 rounded-md shadow-md text-center flex flex-col items-center min-h-[300px] justify-start">
                    <img src={require('../../src/assets/images/image 20.png')} alt="Nutrigenomics Experts" className="mb-4 w-12 h-12" />
                    <h2 className="font-semibold text-lg">QUALIFIED NUTRIGENOMICS <br />EXPERTS AND DIETITIAN</h2>
                    <p className="text-sm mt-2">Experience expert guidance<br /> that supports your journey of<br /> growth</p>
                </div>
                <div className="bg-[#d3ebc7] p-6 rounded-md shadow-md text-center flex flex-col items-center min-h-[300px] justify-start">
                    <img src={require('../../src/assets/images/image 21.png')} alt="Online Consultation" className="mb-4 w-12 h-12" />
                    <h2 className="font-semibold text-lg text-black">ONLINE CONSULTATION</h2>
                    <p className="text-sm mt-2 text-black">Friendly 24/7 customer<br /> support</p>
                </div>
            </div>


        </div>
    );
};

export default PersonalizedCarausel;
