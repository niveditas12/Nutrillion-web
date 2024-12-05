import React from "react";

const PersonalizedNutrition = () => {
  return (
    <div className="relative">
      <img
        src={require("../../src/assets/images/Why Peron.webp")}
        alt="Nutrition"
        className="custom-padding-top w-full  object-cover"
      />

      <div className="absolute top-0 left-0 w-full flex justify-center items-center text-white ">
        <div className="text-center px-0">
          <h1 className="text-4xl font-bold pt-20">Why Personalized Nutrition?</h1>
          <p className="text-xl font-lato pt-2">Because you are unlike anyone else.</p>
        </div>
      </div>

      <div className="custom-padding absolute bottom-0 rounded-lg shadow-lg left-1/2 transform -translate-x-1/2 w-[80%] bg-[#e1e8eb] flex justify-between items-center mb-8">
        <div className="w-8/12 font-lato">
          <p className="text-md">
            <span className="text-[#7c517e] font-semibold">Each body is different</span>
            <span className="text-[#424a51]">—your metabolism, your sensitivities, your activity levels. So why would a generic diet plan work for you? Instead of following trends, we focus on what truly matters: your body, your goals, your life.
              Whether you're aiming to lose weight, boost your energy, manage a chronic condition, or simply feel better every day, we believe that</span>
            <span className="text-[#7c517e]"> personalized nutrition is the key to achieving lasting results.</span><br />
            <span className="text-[#424a51]">By understanding your individual needs, we can craft a plan that not only supports your goals but also fits seamlessly into your life.</span>
          </p>
        </div>
        <div className="w-6/12 p-4">
          <img
            src={require("../../src/assets/images/image11.png")}
            alt="Nutrition Info"
            className="w-full h-full object-cover rounded-lg"
          />
        </div>
      </div>


    </div>
  );
};

export default PersonalizedNutrition;
