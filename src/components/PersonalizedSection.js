import React from "react";
import { MdOutlinePhoneInTalk } from "react-icons/md";
import LazyLoader from "./LazyLoader"; 

const PersonalizedSection = () => {
    return (
        <div className="custom-padding ">
            <div className="custom-padding-top flex flex-col md:flex-row items-center md:items-start md:justify-between space-y-6 md:space-y-0 bg-white">
                <div className="w-full md:w-5/12 ">
                    <LazyLoader
                        src={require('../../src/assets/images/Group 1000005959.png')}
                        alt="Personalized Illustration"
                        placeholder="#f0f0f0"
                        className=""
                    />
                </div>
                <div className="w-full md:w-8/12 text-center md:text-left md:pl-6">
                    <h2 className="custom-padding-bottom text-[#2b343b] text-xl md:text-2xl font-bold font-roboto">
                        Your Personalized Path to Wellness
                    </h2>
                    <p className="custom-padding-bottom font-lato text-[#000000] text-md">
                        Welcome to Nutrition—where your health journey becomes personal. At the
                        heart of every journey toward a healthier life is a story—<span className="text-[#7c517e]">YOUR STORY</span>.
                    </p>
                    <p className="custom-padding-bottom font-lato text-[#000000] text-md">
                        It's a story about who you are, how you live, and the choices you make. But most importantly, it's about the future you're creating, one where your body feels strong, vibrant, and active.
                    </p>
                    <p className="custom-padding-bottom font-lato text-[#000000] text-md">
                        At Nutrillion, we believe that true wellness is not a one-size-fits-all approach. That’s why we’re here—to help you write the next chapter of your health journey with personalized nutrition that speaks directly to you.
                    </p>
                    <button className="bg-gradient-to-r from-[#1E88E5] to-[#1565C0] text-white font-semibold text-sm px-4 py-2 rounded transform transition-all duration-300 ease-in-out hover:scale-110 hover:shadow-2xl hover:opacity-90 active:scale-95">
                        Read more
                    </button>
                </div>
            </div>

            <div className="custom-padding-top flex flex-col md:flex-row items-center md:items-start md:justify-between space-y-6 md:space-y-0 bg-white">
                <div className="   text-center md:text-left">
                    <h2 className="custom-padding-bottom text-xl text-[#2b343b] md:text-2xl font-bold font-lato">
                        Your Story Starts Here
                    </h2>
                    <p className="custom-padding-bottom font-lato text-[#000000] text-md">
                        We understand that change can feel challenging, but we also know that when you have the right support and guidance, every step feels easier
                    </p>
                    <p className="custom-padding-bottom font-lato text-[#000000] text-md">
                        <span className="text-[#7c517e]">Your health is personal</span> —so why should your nutrition be any different?
                    </p>

                    <p className="custom-padding-bottom font-lato text-[#000000] text-md">
                        Take the first step toward a healthier, more vibrant you. Because this isn’t just about food—it’s about creating a future where you feel like the best version of yourself. And that’s a story worth telling!!
                    </p>
                    <div className="flex space-x-8 ">
                        <div className="flex items-center space-x-2 text-center">
                            <img
                                src={require('../../src/assets/images/Vector.png')}
                                alt="Happy Customers"
                                className="w-12 h-auto"
                            />
                            <div>
                                <p className="text-2xl text-[#2B343B] font-prata">500</p>
                                <p className="text-[#2B343B] font-lato">Happy Customers</p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-2 text-center">
                            <img
                                src={require('../../src/assets/images/Vector-1.png')}
                                alt="Awards & Features"
                                className="w-12 h-auto"
                            />
                            <div>
                                <p className="text-2xl text-[#2B343B] font-prata">820</p>
                                <p className="text-[#2B343B] font-lato">Awards & Features</p>
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center space-x-4 mt-8">
                        <div className="bg-[#7C517E] p-3 rounded-full text-white">
                            <MdOutlinePhoneInTalk className="w-5 h-5" />
                        </div>

                        <div>
                            <p className="text-sm text-[#434343] font-medium">We grow with love</p>
                            <h3 className="text-lg font-semibold text-[#303030]">Our experts give best health tips</h3>
                        </div>
                    </div>
                </div>
                <div className="">
                    <LazyLoader
                        src={require('../../src/assets/images/Group 1000005944.png')}
                        alt="Balanced Health Illustration"
                        placeholder="#f0f0f0"
                        className="rounded-lg"
                    />
                </div>
            </div>
        </div>
    );
};

export default PersonalizedSection;
