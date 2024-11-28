import React from 'react';

const StatsSection = () => {
    return (
        <section className="custom-space main-padding-tablet text-center bg-white ">
            <p className="custom-text-space text-orange-600 uppercase tracking-widest text-xs sm:text-sm font-lato">
                Start to Success to a Healthier & Active Life
            </p>
            <h2 className="text-xl md:text-2xl md:text-2xl font-semibold text-gray-800 mb-8 sm:mb-10 font-roboto">
                Achieve your Health & Wellness Goals with Nutrillion
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
                <div className="relative w-52 h-44 sm:w-60 sm:h-52 mx-auto bg-white rounded-full flex items-center justify-center transition-transform duration-200 hover:scale-105">
                    <div className="absolute inset-0 bg-green-300 opacity-50 rounded-full blur-xl"></div>
                    <div className="relative flex flex-col items-center">
                        <p className="text-2xl sm:text-2xl font-bold text-gray-800 font-barlow">3000+</p>
                        <p className="text-gray-500 text-sm font-barlow">Consultation </p>
                    </div>
                </div>
                <div className="relative w-52 h-44 sm:w-60 sm:h-52 mx-auto bg-white rounded-full flex items-center justify-center transition-transform duration-200 hover:scale-105">
                    <div className="absolute inset-0 bg-orange-300 opacity-50 rounded-full blur-xl"></div>
                    <div className="relative flex flex-col items-center">
                        <p className="text-2xl sm:text-2xl font-bold text-gray-800 font-barlow">10+</p>
                        <p className="text-gray-500 text-sm font-barlow">Countries</p>
                    </div>
                </div>
                <div className="relative w-52 h-44 sm:w-60 sm:h-52 mx-auto bg-white rounded-full flex items-center justify-center transition-transform duration-200 hover:scale-105">
                    <div className="absolute inset-0 bg-purple-300 opacity-50 rounded-full blur-xl"></div>
                    <div className="relative flex flex-col items-center">
                        <p className="text-2xl sm:text-2xl  font-bold text-gray-800 font-barlow">10+</p>
                        <p className="text-gray-500 text-sm font-barlow">Years</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default StatsSection;
