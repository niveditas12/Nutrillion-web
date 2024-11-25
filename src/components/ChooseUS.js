import React from 'react';
import { FaPlay } from 'react-icons/fa';

const ChooseUs = () => {
  return (
    <div className="custom-containers flex flex-col lg:flex-row bg-gray-100 left-0 text-left text-white">
      <div className="lg:w-8/12 w-full text-gray-700">
        <h3 className="custom-container-text-top text-[#6DBE45] text-xl sm:text-sm font-semibold font-lato custom-text-space">- Our Story</h3>
        <h1 className="text-3xl text-gray-900 font-roboto custom-text-space">Why Choose Us</h1>
        <p className="font-lato text-xl sm:text-sm text-[#86898C] custom-text-space">
          In today’s fast-paced world, where many of us are caught up in the daily hustle,
          prioritizing our health and wellness often takes a backseat.
        </p>

        <p className="font-lato text-xl sm:text-sm text-[#86898C] custom-text-space">
          At&nbsp;
          <span className="font-semibold text-xl sm:text-sm text-[#7C517E] custom-text-space ">
            Nutrivison Wellness & Genetics Private Limited
          </span>, we recognize the critical importance of proper nutrition for maintaining a healthy, active, and fulfilling lifestyle.
        </p>

        <p className="font-lato text-xl sm:text-sm text-[#86898C] custom-text-space">
          We believe in a personalized approach to health and nutrition, avoiding a
          one-size-fits-all mindset. Understanding that “every person is genetically unique,”
          Nutrivison is committed to developing customized plans tailored to individual health goals.
        </p>

        <p className="font-lato text-xl sm:text-sm text-[#86898C] custom-text-space">
          Our focus is not solely on results; we are dedicated to a process-oriented
          approach that fosters sustainable health and well-being.
        </p>

        <div className="flex space-x-8 pb-2">
          <div className="flex items-center space-x-2 text-center">
            <img
              src={require('../../src/assets/images/Vector.png')}
              alt="Happy Customers"
              className="w-12 h-auto"
            />
            <div>
              <p className="text-2xl text-black-600 font-roboto">500</p>
              <p className="text-black-500 font-lato">Happy Customers</p>
            </div>
          </div>
          <div className="flex items-center space-x-2 text-center">
            <img
              src={require('../../src/assets/images/Vector-1.png')}
              alt="Awards & Features"
              className="w-12 h-auto"
            />
            <div>
              <p className="text-2xl text-black-600 font-roboto">820</p>
              <p className="text-black-500 font-lato">Awards & Features</p>
            </div>
          </div>
        </div>
      </div>
      <div className="lg:w-4/12 w-full flex justify-center lg:justify-end relative">
        <div className="relative">
          <img
            src={require('../../src/assets/images/single-img-two.webp')}
            alt="Healthy Lifestyle"
            className=" opacity-90 transition-opacity duration-300 hover:opacity-70 pt-2"
          />
          <div className="absolute bottom-2 left-2 bg-white p-2 shadow-lg">
            <div className="flex items-center space-x-2 text-center">
              <img
                src={require('../../src/assets/images/Vector-2.png')}
                alt="Successful Customers"
                className="w-12 h-auto"
              />
              <div>
                <p className="text-xl text-black font-roboto">300+</p>
                <p className="text-black font-lato">Successful Customers</p>
              </div>
            </div>
          </div>
          <a
            href="https://www.youtube.com/shorts/puqBs6CPyfw?feature=share"
            target="_blank"
            rel="noopener noreferrer"
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className="flex items-center justify-center w-14 h-14 rounded-full bg-[#6DBE45] border-2 border-green transition-opacity duration-300 hover:bg-opacity-80 transform hover:scale-110">
              <FaPlay className="text-white text-2xl ml-1 transition-transform duration-300 transform hover:rotate-45" />
            </div>
          </a>
        </div>
      </div>
    </div>
  );
};

export default ChooseUs;
