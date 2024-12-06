import React from "react";

const PersonalizedNutrition = () => {
  return (
    <div className="relative">
      <div className="relative w-full h-screen">
        <img
          src={require("../../src/assets/images/Why Peron.webp")}
          alt="Nutrition"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black opacity-40"></div>
      </div>

      <div className="absolute top-0 left-0 w-full flex justify-center items-center text-white z-10">
        <div className="text-center px-4">
          <h1 className="text-4xl font-bold pt-10">Why Personalized Nutrition?</h1>
          <p className="text-xl font-lato pt-2">Because you are unlike anyone else.</p>
        </div>
      </div>

      <div className="custom-padding absolute bottom-0 rounded-lg shadow-lg left-1/2 transform -translate-x-1/2 w-[90%] sm:w-[80%] bg-[#e1e8eb] flex flex-col sm:flex-row justify-between items-center mb-8 z-20">
        <div className="w-full sm:w-8/12 font-lato px-4 sm:px-8">
          <p className="text-md">
            <span className="text-[#7c517e] font-semibold">Each body is different</span>
            <span className="text-[#424a51]">—your metabolism, your sensitivities, your activity levels. So why would a generic diet plan work for you? Instead of following trends, we focus on what truly matters: your body, your goals, your life.
              Whether you're aiming to lose weight, boost your energy, manage a chronic condition, or simply feel better every day, we believe that</span>
            <span className="text-[#7c517e]"> personalized nutrition is the key to achieving lasting results.</span><br />
            <span className="text-[#424a51]">By understanding your individual needs, we can craft a plan that not only supports your goals but also fits seamlessly into your life.</span>
          </p>
        </div>

        <div className="w-full sm:w-6/12 p-4 sm:p-6">
          <img
            src={require("../../src/assets/images/image11.png")}
            alt="Nutrition Info"
            className="w-full h-auto object-cover rounded-lg"
          />
        </div>
      </div>
    </div>
  );
};

export default PersonalizedNutrition;
