import React from "react";

const PersonalizedNutrition = () => {
  return (
    <div className="relative custom-padding-top">
      <div className="relative w-full h-[130vh] sm:h-[78vh] md:h-[60vh] lg:h-[85vh]">
        <img
          src={require("../../src/assets/images/Why Peron.webp")}
          alt="Nutrition"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black opacity-40"></div>
      </div>

      <div className="absolute top-0 left-0 w-full flex justify-center items-center text-white z-10 pt-6">
        <div className="text-center px-4">
          <h1 className="text-4xl font-bold pt-10">Why Personalized Nutrition?</h1>
          <p className="text-xl font-lato pt-2">Because you are unlike anyone else.</p>
        </div>
      </div>

      <div className="absolute inset-0 flex justify-center items-center z-20 pt-36 lg:pt-36 md:pt-14 sm:pt-32 px-4 md:px-8">
  <div className="custom-padding rounded-lg shadow-lg bg-[#e1e8eb] flex flex-col lg:flex-row justify-start md:justify-start items-center md:items-start mb-8 w-full lg:w-8/12 md:h-[430px] sm:h-[330px] lg:h-[350px]">
    <div className="w-full lg:w-full font-lato px-2 sm:px-8">
      <p className="text-md">
        <span className="text-[#7c517e] font-semibold">Each body is different</span>
        <span className="text-[#424a51]">
          —your metabolism, your sensitivities, your activity levels. So why would a generic diet plan work for you? Instead of following trends, we focus on what truly matters: your body, your goals, your life.
        </span>
        <p className="custom-padding-bottom text-[#424a51]">
          Whether you're aiming to lose weight, boost your energy, manage a chronic condition, or simply feel better every day, we believe that personalized nutrition is the key to achieving lasting results.
        </p>
        <p className="custom-padding-bottom text-[#424a51]">
          By understanding your individual needs, we can craft a plan that not only supports your goals but also fits seamlessly into your life.
        </p>
      </p>
    </div>

    <div className="w-full lg:w-9/12 md:w-6/12 p-4 sm:p-6">
      <img
        src={require("../../src/assets/images/image11.png")}
        alt="Nutrition Info"
        className="w-full h-auto object-cover rounded-lg md:item-center"
      />
    </div>
  </div>
</div>


    </div>
  );
};

export default PersonalizedNutrition;
