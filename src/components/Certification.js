import React from 'react';

function Certification() {
    return (
        <div>
            <div className="relative w-full">
                <img
                    src={require('../../src/assets/images/Group 1000005943.jpg')}
                    alt="Background Image"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center text-center z-10 space-y-4 sm:space-y-2 ">
                    <div className="absolute top-4 left-1/2 transform -translate-x-1/2">
                        <h3 className="text-red-500 text-lg font-lato">LOVED BY 200,000 STUDENTS</h3>
                        <p className="text-black text-lg font-bold font-roboto">Community Feedback</p>
                    </div>
                </div>
                <div className="absolute inset-0 flex flex-col sm:flex-row justify-center items-center space-y-8 sm:space-y-0 sm:space-x-8 z-10">
                <div className="w-full sm:w-2/3 flex justify-center items-center">
                        <img
                            src={require('../../src/assets/images/DIPP Certificate.jpg')}
                            alt="Certificate of Recognition"
                            className="custom-containers w-4/5 h-auto shadow-lg"
                        />
                    </div>
                    <div className="custom-container-Text1 w-full sm:w-1/2 text-black flex justify-center items-center">
                        <div className="space-y-2 sm:space-y-4 text-center sm:text-left">
                            <h2 className="text-2xl sm:text-2xl font-bold">Trusted Excellence</h2>
                            <p className="text-lg">
                                Our Certifications Speak for Us!
                            </p>
                            <p className='text-sm text-gray-500 font-semibold'>
                                Nutrivision Wellness and Genetics Private Limited has been officially certified by the Department for Promotion of Industry and Internal Trade as a startup in the Healthcare & Life Sciences industry, specifically in the Healthcare Technology sector.
                            </p>
                            <p className='text-sm text-gray-500 font-semibold'>
                                This empowers Nutrivision as a trusted health and wellness firm that provides nutrition-based health and wellness solutions.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="custom-container flex flex-col md:flex-row justify-between items-center py-24 bg-gray-100 space-y-6 md:space-y-0">
            <div className="flex flex-col items-center text-center space-y-4">
                    <div className="rounded-full">
                        <img
                            src={require('../../src/assets/images/Services.png')}
                            alt="Personalized Approach"
                            className="w-14 h-14"
                        />
                    </div>
                    <h4 className="font-bold text-lg font-roboto">PERSONALIZED APPROACH</h4>
                    <p className="text-gray-500 text-sm font-lato">Free delivery for all orders over $140</p>
                </div>
                <div className="flex flex-col items-center text-center space-y-4">
                    <div className="rounded-full">
                        <img
                            src={require('../../src/assets/images/Services-1.png')}
                            alt="Qualified Experts"
                            className="w-14 h-14"
                        />
                    </div>
                    <h4 className="font-bold text-lg font-roboto">QUALIFIED NUTRIGENOMICS EXPERTS AND DIETITIAN</h4>
                    <p className="text-gray-500 text-sm font-lato">Experience expert guidance that supports your journey of growth</p>
                </div>

                <div className="flex flex-col items-center text-center space-y-4">
                    <div className="rounded-full ">
                        <img
                            src={require('../../src/assets/images/Services-2.png')}
                            alt="Online Consultation"
                            className="w-14 h-14"
                        />
                    </div>
                    <h4 className="font-bold text-lg font-roboto">ONLINE CONSULTATION</h4>
                    <p className="text-gray-500 text-sm font-lato">Friendly 24/7 customer support</p>
                </div>
            </div>
            <div className="relative">
                <img
                    src={require('../../src/assets/images/Last Banner.png')}
                    alt="Background Image"
                    className="w-full h-[250px] sm:h-[380px]"
                />
                <div className="custom-container-Text absolute inset-0 flex items-center">
                    <div className="text-left text-black max-w-lg">
                        <h2 className="text-2xl sm:text-3xl font-bold mb-2 font-roboto">We don’t just address the problem</h2>
                        <p className="text-lg font-lato">we uncover its root cause and deliver personalized solutions.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Certification;
