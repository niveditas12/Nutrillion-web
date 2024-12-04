import React from "react";

function Certification() {
    return (
        <div className="bg-[#f8f9fa] py-10 px-5">
            <div className="text-center max-w-4xl mx-auto mb-8">
                <p className="text-orange-500 text-sm font-semibold uppercase">
                    Loved by 200,000+ Students
                </p>
                <h2 className="text-2xl md:text-3xl font-bold mb-2">
                    Community <span className="text-black">Feedback</span>
                </h2>
                <p className="text-gray-600">
                    Our Certifications Speak for Us!
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-10">
                <div className="bg-white shadow-lg rounded-lg p-5 flex flex-col items-center">
                    <div className="w-45 h-45 bg-gray-200 rounded-lg mb-4">
                        <img src={require('../../src/assets/images/DIPP Certificate New.jpg')}
                            alt="Certificate" className="w-full h-full object-cover rounded-lg" />
                    </div>
                    <p className="text-center font-medium text-gray-700">Certificate</p>
                </div>

                <div className="bg-white shadow-lg rounded-lg p-5 flex flex-col items-center">
                    <div className="w-45 h-45 bg-gray-200 rounded-lg mb-4">
                        <img src={require('../../src/assets/images/DIPP Certificate New.jpg')}
                            alt="Certificate" className="w-full h-full" />
                    </div>
                    <p className="text-center font-medium text-gray-700">Certificate of Recognition</p>
                </div>

                <div className="bg-white shadow-lg rounded-lg p-5 flex flex-col items-center">
                    <div className="w-45 h-45 bg-gray-200 rounded-lg mb-4">
                        <img src={require('../../src/assets/images/DIPP Certificate New.jpg')}
                            alt="Certificate" className="w-full h-full" />                    </div>
                    <p className="text-center font-medium text-gray-700">Certificate</p>
                </div>
            </div>

            <div className="flex justify-center items-center space-x-2">
                <span className="w-3 h-3 bg-gray-400 rounded-full"></span>
                <span className="w-3 h-3 bg-gray-700 rounded-full"></span>
                <span className="w-3 h-3 bg-gray-400 rounded-full"></span>
            </div>
        </div>
    );
}

export default Certification;
