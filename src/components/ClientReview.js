import React from "react";
import CustomLine from './CustomLine';

const ClientReview = () => {
  return (
    <div className="bg-[#569522]  custom-padding custom-padding-top custom-padding-bottom">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center mb-8 w-full">
        <div className="text-white text-left md:text-left">
          <div className="flex items-center mb-2">
            <CustomLine color="#FFFFFF" />
            <h3 className="text-sm md:text-lg font-semibold font-lato ml-2">
              Client Testimonial
            </h3>
          </div>
          <h2 className="text-xl md:text-2xl lg:text-3xl font-bold font-prata">
            What Our Clients Say!
          </h2>
        </div>
        <div className="text-white text-center md:text-right font-libre">
          <p className="text-sm md:text-base text-left sm:text-end">
            99.9% Customer satisfaction based on 600+ Reviews
          </p>
          <p className="text-sm md:text-base text-left sm:text-end">
            and 14,530 Objective Resource <span className="text-yellow-400">★★★★★</span>
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full mb-6">
        <div className="bg-[#436c21] text-white p-6 rounded-lg shadow-lg">
          <div className="flex items-center mb-4">
            <img
              src={require('../../src/assets/images/01.jpg.png')}
              alt="Client"
              className="w-12 h-12 rounded-full mr-4"
            />
            <div>
              <h4 className="font-semibold font-libre">Arabella Joe</h4>
              <p className="text-sm font-lato">Ceo Of Nutrition</p>
            </div>
          </div>
          <p className="text-sm md:text-base font-lato">
            I had an exceptional experience with Nutrillion’s personalized wellness approach and can’t praise their service and support enough. The attention to detail and level of care were truly remarkable. I highly recommend their services—their professionalism and genuine dedication to nutritional wellness really sets them apart.
          </p>
          <div className="mt-2 text-yellow-400 border-none p-0 m-0">
            ★★★★★
          </div>
        </div>

        <div className="bg-[#436c21] text-white p-6 rounded-lg shadow-lg">
          <div className="flex items-center mb-4">
            <img
              src={require('../../src/assets/images/02.jpg.png')}
              alt="Client"
              className="w-12 h-12 rounded-full mr-4"
            />
            <div>
              <h4 className="font-semibold font-libre">Elizabeth Thea</h4>
              <p className="text-sm font-lato">Ceo Of Nutrition</p>
            </div>
          </div>
          <p className="text-sm md:text-base font-lato">
            I had an exceptional experience with Nutrillion’s personalized wellness approach and can’t praise their service and support enough. The attention to detail and level of care were truly remarkable. I highly recommend their services—their professionalism and genuine dedication to nutritional wellness really sets them apart.
          </p>
          <div className="mt-2 text-yellow-400 border-none p-0 m-0">
            ★★★★★
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientReview;
