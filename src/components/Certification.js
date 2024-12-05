import React from "react";

function Certification() {
    return (
        <div className="custom-padding-top bg-[#f8f9fa] w-full">
            <div className="text-center max-w-full mb-8 px-5">
                <p className="text-[#f3875b] text-sm font-semibold uppercase font-lato">
                    Loved by 200,000+ Students
                </p>
                <h2 className="text-2xl md:text-3xl font-roboto mb-2">
                    <span className="font-semibold">Community</span> <span className="font-bold text-black">Feedback</span>
                </h2>

                <p className="text-[#2B343B] font-lato">
                    Our Certifications Speak for Us!
                </p>
            </div>

            <div className="custom-padding grid grid-cols-1 md:grid-cols-3 gap-6 w-full mb-10 px-0">
                <div className="bg-white shadow-lg rounded-lg p-5 flex flex-col items-center">
                    <div className="w-45 h-45 bg-gray-200 rounded-lg mb-4">
                        <img
                            src={require('../../src/assets/images/DIPP Certificate New.jpg')}
                            alt="Certificate"
                            className="w-full h-full object-cover rounded-lg"
                        />
                    </div>
                    <p className="text-center font-medium text-[#636363]">Certificate</p>
                </div>

                <div className="bg-white shadow-lg rounded-lg p-5 flex flex-col items-center">
                    <div className="w-45 h-45 bg-gray-200 rounded-lg mb-4">
                        <img
                            src={require('../../src/assets/images/DIPP Certificate New.jpg')}
                            alt="Certificate"
                            className="w-full h-full"
                        />
                    </div>
                    <p className="text-center font-medium text-[#636363]">Certificate of Recognition</p>
                </div>

                <div className="bg-white shadow-lg rounded-lg p-5 flex flex-col items-center">
                    <div className="w-45 h-45 bg-gray-200 rounded-lg mb-4">
                        <img
                            src={require('../../src/assets/images/DIPP Certificate New.jpg')}
                            alt="Certificate"
                            className="w-full h-full"
                        />
                    </div>
                    <p className="text-center font-medium text-[#636363]">Certificate</p>
                </div>
            </div>

            <div className="custom-padding-bottom flex justify-center items-center space-x-1">
                <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
                <span className="w-2 h-2 bg-gray-700 rounded-full"></span>
                <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
            </div>
        </div>
    );
}

export default Certification;
