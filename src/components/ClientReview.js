// import React, { useState, useEffect } from 'react';
// import '../../src/assets/css/style.css';

// const ClientReview = () => {
//     const [currentIndex, setCurrentIndex] = useState(0);
//     const [fade, setFade] = useState(false);
//     const reviews = [
//         {
//             quote: "I had an exceptional experience with Nutrition's personalized wellness approach and can't praise their service and support enough. The attention to detail and level of care were truly remarkable. I highly recommend their services—their professionalism and genuine dedication to nutritional wellness really sets them apart.",
//             name: "Smita Chandra",
//             location: "Delhi, India",
//             avatar: require('../../src/assets/images/01.png.png'),
//         },
//         {
//             quote: "I had an exceptional experience with Nutrition's personalized wellness approach and can't praise their service and support enough. The attention to detail and level of care were truly remarkable. I highly recommend their services—their professionalism and genuine dedication to nutritional wellness really sets them apart.",
//             name: "Ravi Kumar",
//             location: "Mumbai, India",
//             avatar: require('../../src/assets/images/01.png.png'),
//         },
//         {
//             quote: "I had an exceptional experience with Nutrition's personalized wellness approach and can't praise their service and support enough. The attention to detail and level of care were truly remarkable. I highly recommend their services—their professionalism and genuine dedication to nutritional wellness really sets them apart.",
//             name: "Anjali Sharma",
//             location: "Bangalore, India",
//             avatar: require('../../src/assets/images/01.png.png'),
//         },
//         {
//             quote: "I had an exceptional experience with Nutrition's personalized wellness approach and can't praise their service and support enough. The attention to detail and level of care were truly remarkable. I highly recommend their services—their professionalism and genuine dedication to nutritional wellness really sets them apart.",
//             name: "Harish Mehta",
//             location: "Chennai, India",
//             avatar: require('../../src/assets/images/01.png.png'),
//         },
//         {
//             quote: "I had an exceptional experience with Nutrition's personalized wellness approach and can't praise their service and support enough. The attention to detail and level of care were truly remarkable. I highly recommend their services—their professionalism and genuine dedication to nutritional wellness really sets them apart.",
//             name: "Priya Kapoor",
//             location: "Delhi, India",
//             avatar: require('../../src/assets/images/01.png.png'),
//         },
//     ];

//     const nextReview = () => {
//         setFade(true);
//         setTimeout(() => {
//             setCurrentIndex((prevIndex) => (prevIndex + 1) % reviews.length);
//             setFade(false);
//         }, 1000);
//     };

//     const prevReview = () => {
//         setFade(true);
//         setTimeout(() => {
//             setCurrentIndex((prevIndex) =>
//                 prevIndex === 0 ? reviews.length - 1 : prevIndex - 1
//             );
//             setFade(false);
//         }, 1000);
//     };

//     useEffect(() => {
//         const reviewInterval = setInterval(nextReview, 4000);
//         return () => clearInterval(reviewInterval);
//     }, []);

//     return (
//         <div>
//             <div className="relative flex flex-wrap items-center">
//                 <img
//                     src={require('../../src/assets/images/Main Banner 3.webp')}
//                     alt="Full Width"
//                     className="absolute inset-0 w-full h-full object-cover"
//                 />
//                 <div
//                     className="absolute inset-0"
//                     style={{ backgroundColor: '#9DCA00', opacity: 0.9 }}
//                 />
//                 <div className="relative z-10 w-full lg:flex">
//                     <div className="custom-containers w-full lg:w-4/12 flex items-center justify-end relative">
//                         <div className="absolute inset-0 bg-[#9DCA00] bg-opacity-30 rounded-lg"></div>
//                         <img
//                             src={require('../../src/assets/images/single-img-three.webp')}
//                             alt="Client"
//                             className="w-full z-0 transform sm:translate-x-0"
//                         />
//                     </div>
//                     <div className=" custom-container-text-top  custom-container w-full lg:w-8/12 text-white rounded-lg px-4 lg:px-8 py-2">
//                     <p className="custom-text-space uppercase text-lg sm:text-xl md:text-sm font-semibold mb-2 tracking-wide font-lato">
//                     - Client Testimonials</p>
//                         <h2 className="custom-text-space text-3xl font-bold mb-2 font-prata">What Our Clients Say!</h2>
//                         <div className="bg-green-900 bg-opacity-30 p-4 shadow-md ">
//                             <p className={`text-xl sm:text-xl md:text-sm mb-4 leading-relaxed font-lato italic text-sm transition-all duration-1000 ease-in-out ${fade ? 'opacity-0' : 'opacity-100'}`}>
//                                 <span className="text-3xl align-middle">“</span>
//                                 {reviews[currentIndex].quote}
//                                 <span className="text-3xl align-middle">”</span>
//                             </p>
//                             <div className="flex items-center">
//                                 <img
//                                     src={reviews[currentIndex].avatar}
//                                     alt="Client Avatar"
//                                     className="w-14 h-14 rounded-full"
//                                 />
//                                 <div>
//                                     <p className="font-semibold text-sm font-lato">{reviews[currentIndex].name}</p>
//                                     <p className="text-xs font-lato">{reviews[currentIndex].location}</p>
//                                 </div>
//                             </div>
//                         </div>
//                         <div className="flex justify-center space-x-2 mt-4 sm:mt-6 md:mt-8">
//                         {reviews.map((_, index) => (
//                                 <button
//                                     key={index}
//                                     onClick={() => setCurrentIndex(index)}
//                                     className={`w-2 h-2 rounded-full bg-white ${index === currentIndex ? 'bg-[#2B343B]' : 'bg-opacity-50'} transition-all duration-200`}
//                                 />
//                             ))}
//                         </div>
//                     </div>
//                 </div>
//             </div>
//             <div className=" custom-containers flex flex-col items-center mt-16 mb-16 px-4 lg:px-0">
//                 <h3 className="text-3xl text-gray-700 mb-8 font-prata">They Trust Us</h3>
//                 <div className="w-full max-w-5xl bg-white shadow-lg rounded-lg p-8 flex flex-wrap justify-between items-center">
//                     <img
//                         src={require('../../src/assets/images/client-05.png.png')}
//                         alt="Logo 1"
//                         className="w-24  h-auto opacity-75 filter brightness-75 mb-4 sm:mb-0"
                        
//                     />
//                     <img
//                         src={require('../../src/assets/images/client-03.png.png')}
//                         alt="Logo 2"
//                         className="w-24 h-auto opacity-75 filter brightness-75 mb-4 sm:mb-0"
//                     />
//                     <img
//                         src={require('../../src/assets/images/client-04.png.png')}
//                         alt="Logo 3"
//                         className="w-24 h-auto opacity-75 filter brightness-75 mb-4 sm:mb-0"
                        
//                     />
//                     <img
//                         src={require('../../src/assets/images/client-05.png.png')}
//                         alt="Logo 4"
//                         className="w-24  h-auto opacity-75 filter brightness-75 mb-4 sm:mb-0"
//                     />
//                     <img
//                         src={require('../../src/assets/images/client-06.png.png')}
//                         alt="Logo 5"
//                         className="w-24  h-auto opacity-75 filter brightness-75 mb-4 sm:mb-0"
//                     />
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default ClientReview;
import React from "react";

const ClientReview = () => {
    return (
        <div className="bg-[#569522] py-10 px-5">
          {/* Header Section */}
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 items-center mb-8">
            {/* Left Side of Header */}
            <div className="text-white text-center md:text-left">
              <h3 className="text-lg md:text-xl font-semibold mb-2">
                Client Testimonial
              </h3>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold">
                What Our Clients Say!
              </h2>
            </div>
    
            {/* Right Side of Header */}
            <div className="text-white text-center md:text-right">
              <p className="text-sm md:text-base">
                99.9% Customer satisfaction based on 600+ Reviews
              </p>
              <p className="text-sm md:text-base">
                and 14,530 Objective Resource ⭐⭐⭐⭐⭐
              </p>
            </div>
          </div>
    
          {/* Testimonials Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
            {/* Testimonial 1 */}
            <div className="bg-[#436c21] text-white p-6 rounded-lg shadow-lg">
              <div className="flex items-center mb-4">
                <img
                  src="https://via.placeholder.com/50"
                  alt="Client"
                  className="w-12 h-12 rounded-full mr-4"
                />
                <div>
                  <h4 className="font-bold">Arabella Joe</h4>
                  <p className="text-sm">CEO at Nutriion</p>
                </div>
              </div>
              <p className="text-sm md:text-base">
                I had an exceptional experience with Nutriion’s personalized
                wellness approach and can’t praise their service and support
                enough. The attention to detail and level of care were truly
                remarkable. I highly recommend their services—their professionalism
                and genuine dedication to nutritional wellness really sets them
                apart.
              </p>
              <div className="mt-4 text-yellow-400">⭐⭐⭐⭐⭐</div>
            </div>
    
            <div className="bg-[#436c21] text-white p-6 rounded-lg shadow-lg">
              <div className="flex items-center mb-4">
                <img
                  src="https://via.placeholder.com/50"
                  alt="Client"
                  className="w-12 h-12 rounded-full mr-4"
                />
                <div>
                  <h4 className="font-bold">Elizabeth Thea</h4>
                  <p className="text-sm">CEO at Nutriion</p>
                </div>
              </div>
              <p className="text-sm md:text-base">
                I had an exceptional experience with Nutriion’s personalized
                wellness approach and can’t praise their service and support
                enough. The attention to detail and level of care were truly
                remarkable. I highly recommend their services—their professionalism
                and genuine dedication to nutritional wellness really sets them
                apart.
              </p>
              <div className="mt-4 text-yellow-400">⭐⭐⭐⭐⭐</div>
            </div>
          </div>
        </div>
      );
    };

export default ClientReview;
