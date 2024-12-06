import React from "react";  

const PersonalizedCarausel = () => {     
    return (         
        <div className="relative">             
            <div className="relative">                 
                <img                     
                    src={require('../../src/assets/images/Red one in Blue.png')}                     
                    alt="Nutrition"                     
                    className="custom-padding-top w-full h-auto main-padding-mobile" // Apply custom class for mobile view only
                />                 
                <div className="custom-padding absolute top-0 left-0 right-0 bottom-0 text-white z-10 flex flex-col justify-center">                     
                    <h1 className="pb-8 sm:pb-0 text-lg sm:text-2xl md:text-3xl font-semibold mt-12 font-roboto">                         
                        <span className="block sm:inline">A Personalized</span>                         
                        <span className="block sm:inline">Approach to</span>                         
                        <span className="block sm:inline">Nutrition</span>                     
                    </h1>                     
                    <p className="custom-padding-bottom text-base sm:text-lg md:text-md mt-4 font-lato hidden sm:block">                         
                        Imagine waking up each day knowing that the food you eat is perfectly <br /> aligned with your body’s unique needs.                         
                        <br />                         
                        It's not a dream—it’s possible with personalized nutrition. Our team of <br /> experts is here to guide you every step of the way.                         
                        <br className="custom-padding-bottom" />                         
                        From understanding your specific nutritional requirements to tailoring a plan <br /> that fits your lifestyle,                         
                        we provide a roadmap that’s as unique as you are.                         
                        <br className="custom-padding-bottom" />                         
                        No more guesswork. No more confusion. Just simple, science-backed <br />                         
                        nutrition designed with your health, goals, and life in mind.                     
                    </p>                 
                </div>             
            </div>             
            <div className="custom-padding-top custom-padding-bottom flex flex-col sm:flex-row justify-center items-center gap-8 px-4">                 
                <div className="bg-[#d3ebc7] p-4 rounded-md shadow-[4px_4px_10px_#00000029] text-center flex flex-col items-center min-h-[320px] justify-center">                     
                    <img src={require('../../src/assets/images/image.png')} alt="Personalized Approach" className="mb-4 w-12 h-12" />                     
                    <h2 className="font-semibold text-lg text-black font-roboto">PERSONALIZED APPROACH</h2>                     
                    <p className="text-sm mt-2 text-black font-lato">Nutritional plan that fits<br /> your lifestyle</p>                 
                </div>                 
                <div className="bg-white border-[rgb(180,180,180)] p-4 rounded-md shadow-[4px_4px_10px_#00000029] text-center flex flex-col items-center min-h-[320px] justify-center">                     
                    <div className="bg-[#0a4d3c] p-2 rounded-full mb-4">                         
                        <img src={require('../../src/assets/images/image 20.png')} alt="Nutrigenomics Experts" className="w-12 h-12 rounded-full" /> {/* Circular image */}                     
                    </div>                     
                    <h2 className="font-semibold text-lg font-roboto">QUALIFIED NUTRIGENOMICS <br />EXPERTS AND DIETITIAN</h2>                     
                    <p className="text-sm mt-2 font-lato">Experience expert guidance<br /> that supports your journey of<br /> growth</p>                 
                </div>                  
                <div className="bg-[#d3ebc7] p-6 rounded-md shadow-[4px_4px_10px_#00000029] text-center flex flex-col items-center min-h-[320px] justify-center">                     
                    <img src={require('../../src/assets/images/image 21.png')} alt="Personalized Approach" className="mb-4 w-12 h-12" />                     
                    <h2 className="font-semibold text-lg text-black font-roboto">ONLINE CONSULTATION</h2>                     
                    <p className="text-sm mt-2 text-black font-lato">Friendly 24/7 customer <br /> support</p>                 
                </div>             
            </div>          
        </div>     
    ); 
};  

export default PersonalizedCarausel;
