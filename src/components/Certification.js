import React from 'react';

function Certification() {
    return (
        <div>
            <div className="relative w-full">
                <img
                    src={require('../../src/assets/images/Group 1000005943.jpg')}
                    alt="Background Image"
                    className="w-full h-[700px] sm:h-[400px] md:h-[830px] lg:h-[540px] xl:h-[550px] object-cover"
                />
                <div className="absolute inset-0 flex flex-col items-center text-center z-10  sm:space-y-2 mt-4">
                    <div className="w-full text-center">
                        <h3 className=" text-red-500 text-xl sm:text-sm md:text-base lg:text-lg xl:text-xl font-lato">
                            LOVED BY 200,000 STUDENTS
                        </h3>
                        <p className="text-black text-xl sm:text-sm md:text-base lg:text-lg xl:text-xl font-bold font-roboto">
                            Community Feedback
                        </p>
                    </div>
                    <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row xl:flex-row items-center justify-between w-full sm:w-5/6 relative z-20 main-padding-mobile">
                        <img
                            src={require('../../src/assets/images/DIPP Certificate.jpg')}
                            alt="Certificate of Recognition"
                            className="w-56 sm:w-72 md:w-[850px] lg:w-[550px] xl:w-[500px] h-auto mt-0 md:mt-0 ml-[-10px] sm:ml-[-70px] md:ml-[-95px] lg:ml-[-95px] xl:ml-[-95px] 2xl:ml-[-95px] 
        md:ml-[0px] lg:ml-[-95px] xl:ml-[-95px] z-0"
                        />
                        <div className="custom-text-space flex flex-col space-y-0 sm:w-full text-center md:text-left md:pl-4 md:pr-4 lg:pl-24 lg:pr-0 z-10">
                            <h2 className="custom-text-space text-base text-xl sm:text-lg md:text-xl lg:text-2xl xl:text-3xl text-[#2B343B] font-bold">
                                Trusted Excellence
                            </h2>
                            <p className="custom-text-space text-xl sm:text-base md:text-lg text-[#2B343B]">
                                Our Certifications Speak for Us!
                            </p>
                            <p className="custom-text-space text-xl sm:text-sm text-[#86898C] font-semibold">
                                Nutrivision Wellness and Genetics Private Limited has been officially certified by the Department for Promotion of Industry and Internal Trade as a startup in the Healthcare & Life Sciences industry, specifically in the Healthcare Technology sector.
                            </p>
                            <p className="text-xl sm:text-sm text-[#86898C] font-semibold">
                                This empowers Nutrillion as a trusted health and wellness firm that provides nutrition-based health and wellness solutions.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="custom-containers flex flex-col md:flex-row justify-between items-center py-8 md:py-24 bg-gray-100 space-y-6 md:space-y-0 px-4 sm:px-0">
                <div className="flex flex-col items-center text-center space-y-0">
                    <div className="rounded-full custom-text-space ">
                        <img
                            src={require('../../src/assets/images/Services.png')}
                            alt="Personalized Approach"
                            className="w-12 h-12 sm:w-14 sm:h-14  "
                        />
                    </div>
                    <h4 className="font-bold text-base text-xl sm:text-lg font-roboto custom-text-space">PERSONALIZED APPROACH</h4>
                    <p className="text-[#000000] text-lg sm:text-sm font-lato">Free delivery for all orders over $140</p>
                </div>
                <div className="flex flex-col items-center text-center space-y-0">
                    <div className="rounded-full custom-text-space">
                        <img
                            src={require('../../src/assets/images/Services-1.png')}
                            alt="Qualified Experts"
                            className="w-12 h-12 sm:w-14 sm:h-14"
                        />
                    </div>
                    <h4 className="font-bold text-base text-xl sm:text-lg font-roboto custom-text-space">QUALIFIED NUTRIGENOMICS EXPERTS AND DIETITIAN</h4>
                    <p className="text-[#000000] text-xl sm:text-sm font-lato">Experience expert guidance that support your journey of growth</p>
                </div>
                <div className="flex flex-col items-center text-center space-y-0">
                    <div className="rounded-full custom-text-space">
                        <img
                            src={require('../../src/assets/images/Services-2.png')}
                            alt="Online Consultation"
                            className="w-12 h-12 sm:w-14 sm:h-14"
                        />
                    </div>
                    <h4 className="font-bold text-base text-xl sm:text-lg font-roboto custom-text-space">ONLINE CONSULTATION</h4>
                    <p className="text-[#000000] text-xl sm:text-sm font-lato">Friendly 24/7 customer support</p>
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
                        <h2 className="text-xl sm:text-lg md:text-3xl font-bold  font-roboto custom-text-space">
                            We don’t just
                            <span className="block sm:inline"> address the problem</span>
                        </h2>
                        <p className="text-lg sm:text-sm md:text-lg font-lato">
                            we uncover its root cause
                            <span className="block sm:inline"> and deliver personalized </span>
                            <span className="block sm:inline">solutions.</span>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Certification;
