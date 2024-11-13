import React from 'react';

const StatsSection = () => {
    return (
        <section className="custom-space text-center bg-white">
            <p className="text-orange-600 uppercase tracking-widest text-sm font-lato">
                Start to Success to a Healthier & Active Life
            </p>
            <h2 className="text-2xl md:text-2xl font-semibold text-gray-800 mb-12 font-roboto">
                Achieve your Health & Wellness Goals with Nutrillion
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-0 max-w-3xl mx-auto">
                <div className="relative w-60 h-52 mx-auto bg-white rounded-full flex items-center justify-center transition-transform duration-200 hover:scale-105">
                    <div className="absolute inset-0 bg-green-300 opacity-50 rounded-full blur-xl"></div>
                    <div className="relative flex flex-col items-center">
                        <p className="text-2xl font-bold text-gray-800 font-barlow">40+</p>
                        <p className="text-gray-500 text-sm font-barlow">Number of Affiliated Schools</p>
                    </div>
                </div>
                <div className="relative w-60 h-52 mx-auto bg-white rounded-full flex items-center justify-center transition-transform duration-200 hover:scale-105">
                    <div className="absolute inset-0 bg-orange-300 opacity-50 rounded-full blur-xl"></div>
                    <div className="relative flex flex-col items-center">
                        <p className="text-2xl font-bold text-gray-800 font-barlow">250+</p>
                        <p className="text-gray-500 text-sm font-barlow">Number of Teachers Trained/Placed</p>
                    </div>
                </div>
                <div className="relative w-60 h-52 mx-auto bg-white rounded-full flex items-center justify-center transition-transform duration-200 hover:scale-105">
                    <div className="absolute inset-0 bg-purple-300 opacity-50 rounded-full blur-xl"></div>
                    <div className="relative flex flex-col items-center">
                        <p className="text-2xl font-bold text-gray-800 font-barlow">10,000+</p>
                        <p className="text-gray-500 text-sm font-barlow">Number of Students</p>
                    </div>
                </div>
            </div>

        </section>
    );
};

export default StatsSection;
