import React from 'react';

const PersonalizedNutrition = () => {
  return (
    <div
    className="relative bg-cover bg-center custom-padding-top"
    style={{ backgroundImage: 'url(' + require('../../src/assets/images/Why Peron.webp') + ')' }}
  >
    <div className="absolute inset-0 bg-black opacity-40"></div> 
    
    <div className="relative z-10 text-white">
      <h1 className="text-center text-3xl lg:text-5xl font-bold ">Why Personalized Nutrition?</h1>
      <p className="text-center text-lg lg:text-xl ">Because you are unlike anyone else.</p>
  
      <div className="rounded-lg shadow-lg grid md:grid-cols-6">
        <div className="md:col-span-4 space-y-4 text-gray-800">
          <p className="text-lg">
            <strong>Each body is different</strong>—your metabolism, your sensitivities, your activity levels. So why
            would a generic diet plan work for you? Instead of following trends, we focus on what truly matters: your
            body, your goals, your life.
          </p>
          <p className="text-lg">
            Whether you're aiming to lose weight, boost your energy, manage a chronic condition, or simply feel
            better every day, we believe that <strong>personalized nutrition is the key to achieving lasting results</strong>.
          </p>
          <p className="text-lg">
            By understanding your individual needs, we can craft a plan that not only supports your goals but also
            fits seamlessly into your life.
          </p>
        </div>
        <div className="md:col-span-2 flex justify-center">
          <img
            src={require('../../src/assets/images/image11.png')}
            alt="Nutrition Imagery"
            className="rounded-lg w-full md:w-auto"
          />
        </div>
      </div>
    </div>
  </div>
  
  );
};

export default PersonalizedNutrition;
