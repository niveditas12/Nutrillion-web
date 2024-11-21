import React from 'react';

function Certification() {
    return (
        <div>
            <div className="relative w-full">
                <img
                    src={require('../../src/assets/images/Group 1000005943.jpg')}
                    alt="Background Image"
                    className="w-full h-[200px] sm:h-[300px] md:h-[400px] lg:h-[500px] xl:h-[600px] object-cover"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center z-10 space-y-4 sm:space-y-2">
                    <div className="absolute top-4 left-1/2 transform -translate-x-1/2">
                        <h3 className="text-red-500 text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl font-lato">
                            LOVED BY 200,000 STUDENTS
                        </h3>
                        <p className="text-black text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl font-bold font-roboto">
                            Community Feedback
                        </p>
                    </div>
                </div>
                <div className="absolute inset-0 flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-8 z-10 px-4 sm:px-6 lg:px-12 xl:px-16">
                    <div className="w-full sm:w-2/3 flex justify-center items-center">
                        <img
                            src={require('../../src/assets/images/DIPP Certificate.jpg')}
                            alt="Certificate of Recognition"
                            className="w-full sm:w-5/6 h-auto mt-4 sm:mt-8"
                        />
                    </div>
                    <div className="w-full sm:w-1/2 flex justify-center items-center px-4 sm:px-0">
                        <div className="space-y-2 sm:space-y-4 text-center sm:text-left">
                            <h2 className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl text-[#2B343B] font-bold">
                                Trusted Excellence
                            </h2>
                            <p className="text-sm sm:text-base md:text-lg text-[#2B343B]">
                                Our Certifications Speak for Us!
                            </p>
                            <p className="text-xs sm:text-sm text-[#86898C] font-semibold">
                                Nutrivision Wellness and Genetics Private Limited has been officially certified by the Department for Promotion of Industry and Internal Trade as a startup in the Healthcare & Life Sciences industry, specifically in the Healthcare Technology sector.
                            </p>
                            <p className="text-xs sm:text-sm text-[#86898C] font-semibold">
                                This empowers Nutrillion as a trusted health and wellness firm that provides nutrition based health and wellness solutions.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="custom-containers flex flex-col md:flex-row justify-between items-center py-8 md:py-24 bg-gray-100 space-y-6 md:space-y-0 px-4 sm:px-0">
                <div className="flex flex-col items-center text-center space-y-4">
                    <div className="rounded-full">
                        <img
                            src={require('../../src/assets/images/Services.png')}
                            alt="Personalized Approach"
                            className="w-12 h-12 sm:w-14 sm:h-14"
                        />
                    </div>
                    <h4 className="font-bold text-base sm:text-lg font-roboto">PERSONALIZED APPROACH</h4>
                    <p className="text-[#000000] text-xs sm:text-sm font-lato">Free delivery for all orders over $140</p>
                </div>
                <div className="flex flex-col items-center text-center space-y-4">
                    <div className="rounded-full">
                        <img
                            src={require('../../src/assets/images/Services-1.png')}
                            alt="Qualified Experts"
                            className="w-12 h-12 sm:w-14 sm:h-14"
                        />
                    </div>
                    <h4 className="font-bold text-base sm:text-lg font-roboto">QUALIFIED NUTRIGENOMICS EXPERTS AND DIETITIAN</h4>
                    <p className="text-[#000000] text-xs sm:text-sm font-lato">Experience expert guidance that support your journey of growth</p>
                </div>
                <div className="flex flex-col items-center text-center space-y-4">
                    <div className="rounded-full">
                        <img
                            src={require('../../src/assets/images/Services-2.png')}
                            alt="Online Consultation"
                            className="w-12 h-12 sm:w-14 sm:h-14"
                        />
                    </div>
                    <h4 className="font-bold text-base sm:text-lg font-roboto">ONLINE CONSULTATION</h4>
                    <p className="text-[#000000] text-xs sm:text-sm font-lato">Friendly 24/7 customer support</p>
                </div>
            </div>

            <div className="relative">
                <img
                    src={require('../../src/assets/images/Last Banner.png')}
                    alt="Background Image"
                    className="w-full h-[180px] sm:h-[250px] md:h-[380px]"
                />
                <div className="custom-containers absolute inset-0 flex items-center px-4 sm:px-8">
                    <div className="text-left text-black max-w-lg">
                        <h2 className="text-sm sm:text-lg md:text-3xl font-bold mb-2 font-roboto">
                            We don’t just
                            <span className="block sm:inline"> address the problem</span>
                        </h2>
                        <p className="text-xs sm:text-sm md:text-lg font-lato">
                            we uncover its root cause and
                            <span className="block sm:inline">deliver personalized solutions.</span>
                        </p>
                    </div>

                </div>
            </div>

        </div>
    );
}

export default Certification;
