import React from 'react';
import { FaPlay } from 'react-icons/fa';

const ChooseUs = () => {
  return (
    <div className="custom-container  flex flex-col lg:flex-row bg-gray-100 left-0 text-left text-white">
      <div className="lg:w-8/12 w-full custom-container-Text1 space-y-4 text-gray-700">
        <h3 className="custom-container-text-top text-[#6DBE45] text-lg font-semibold font-roboto mt-4">- Our Story</h3>
        <h1 className="text-3xl font-bold text-gray-900 font-roboto">Why Choose Us</h1>
        <p className="font-roboto text-sm">
          In today’s fast-paced world, where many of us are caught up in the daily hustle,
          prioritizing our health and wellness often takes a backseat.<br/> At
          <span className="font-semibold text-gray-900"> Nutrivision Wellness & Genetics Private Limited</span>, we recognize the critical
          importance of proper nutrition for maintaining a healthy, active, and fulfilling lifestyle.<br /> <br/>
          We believe in a personalized approach to health and nutrition, avoiding a
          one-size-fits-all mindset. Understanding that “every person is genetically unique,”
          Nutrivision is committed to developing customized plans tailored to individual
          health goals.<br />
          Our focus is not solely on results; we are dedicated to a process-oriented
          approach that fosters sustainable health and well-being.
        </p>
        <div className="flex space-x-8">
          <div className="flex items-center space-x-2 text-center">
            <img
              src={require('../../src/assets/images/Vector.png')}
              alt="Happy Customers"
              className="w-12 h-12"
            />
            <div>
              <p className="text-2xl font-bold text-gray-600 font-roboto">500</p>
              <p className="text-gray-500 font-lato">Happy Customers</p>
            </div>
          </div>
          <div className="flex items-center space-x-2 text-center">
            <img
              src={require('../../src/assets/images/Vector-1.png')}
              alt="Awards & Features"
              className="w-12 h-12"
            />
            <div>
              <p className="text-2xl font-bold text-gray-600 font-roboto">820</p>
              <p className="text-gray-500 font-lato">Awards & Features</p>
            </div>
          </div>
          <div className="flex items-center space-x-2 text-center">
            <img
              src={require('../../src/assets/images/Vector-2.png')}
              alt="Successful Customers"
              className="w-12 h-12"
            />
            <div>
              <p className="text-2xl font-bold text-gray-600 font-roboto">300+</p>
              <p className="text-gray-500 font-lato">Successful Customers</p>
            </div>
          </div>
        </div>
      </div>
      <div className="lg:w-4/12 w-full flex justify-center lg:justify-end ">
        <div className="relative">
          <img
            src={require('../../src/assets/images/single-img-two.webp')}
            alt="Healthy Lifestyle"
            className="rounded-lg shadow-lg opacity-90 transition-opacity duration-300 hover:opacity-70"
          />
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
}

export default ChooseUs;
