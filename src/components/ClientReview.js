import React, { useEffect, useState, useRef } from "react";
import CustomLine from './CustomLine';

const ClientReview = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={sectionRef}
      className="bg-[#569522] custom-padding xl-screen-padding pt-80 pb-80"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center mb-8 w-full">
        <div className="text-white text-left md:text-left">
          <div className="flex items-center mb-2">
            <CustomLine color="#FFFFFF" />
            <h3 className="text-h2 font-semibold font-lato ml-2">
              Client Testimonial
            </h3>
          </div>
          <h2 className="text-h2 font-semibold font-merriweather">
            What Our Clients Say!
          </h2>
        </div>
        <div className="text-white md:text-right font-libre">
          <p className="text-h2 text-left sm:text-end">
            99.9% Customer satisfaction based on 600+ Reviews
          </p>
          <p className="text-h2 text-left sm:text-end pt-2">
            and 14,530 Objective Resource <span className="text-yellow-400">★★★★★</span>
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full mb-6">
        <div
          className={`bg-[#436c21] text-white p-6 rounded-lg shadow-lg ${isVisible ? "slide-left" : "opacity-0"
            }`}
        >
          <div className="flex items-center mb-4">
            <div className="">
              <img
                src={require('../../src/assets/images/01.jpg.png')}
                alt="Client"
                className="w-12 rounded-full mr-4"
              />
            </div>
            <div>
              <h4 className="font-semibold text-h2 font-libre">Arabella Joe</h4>
              <p className="text-p font-lato">Ceo Of Nutrition</p>
            </div>
          </div>
          <p className="text-p md:text-base font-lato">
            I had an exceptional experience with Nutrillion’s personalized wellness approach and can’t praise their service and support enough. The attention to detail and level of care were truly remarkable. I highly recommend their services—their professionalism and genuine dedication to nutritional wellness really sets them apart.
          </p>
          <div className="mt-2 text-yellow-400 border-none p-0 m-0">
            ★★★★★
          </div>
        </div>

        <div
          className={`bg-[#436c21] text-white p-6 rounded-lg shadow-lg ${isVisible ? "slide-right" : "opacity-0"
            }`}
        >
          <div className="flex items-center mb-4">
            <div className="">
              <img
                src={require('../../src/assets/images/02.jpg.png')}
                alt="Client"
                className="w-12 rounded-full mr-4"
              />
            </div>
            <div>
              <h4 className="font-semibold text-h2 font-libre">Elizabeth Thea</h4>
              <p className="text-p font-lato">Ceo Of Nutrition</p>
            </div>
          </div>
          <p className="text-p md:text-base font-lato">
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
