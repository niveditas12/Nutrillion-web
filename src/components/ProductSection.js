import React from 'react';
import { FaRegHeart } from "react-icons/fa";
import { RxEyeOpen } from "react-icons/rx";

const ProductSection = () => {
    const products = [
        { id: 1, name: "Product_1", price: "$260", originalPrice: "$360", rating: 4.5, reviews: 65 },
        { id: 2, name: "Product_2", price: "$960", originalPrice: "$1160", rating: 4.5, reviews: 65 },
        { id: 3, name: "Product_3", price: "$160", originalPrice: "$170", rating: 4.5, reviews: 65 },
        { id: 4, name: "Product_4", price: "$360", rating: 4.5, reviews: 65 },
    ];

    return (
        <section className="custom-space grid gap-4 mx-auto max-w-screen-xl custom-container relative">
            <img
                src={require('../../src/assets/images/Element.png')}
                alt="Top Left Image"
                className="absolute top-[-5rem] sm:top-[-8rem] left-2 w-20 h-auto object-cover rounded-full z-10 md:w-32 sm:w-24"
                style={{ transform: 'rotate(17deg)' }}
            />

            <div className="flex justify-between items-center mb-4 mt-6">
                <div className="flex flex-col">
                    <div className="flex items-center custom-text-space">
                        <div className="h-6 w-6 bg-red-500 mr-2 "></div>
                        <p className="text-red-500 font-semibold font-lato">This Month</p>
                    </div>
                    <h2 className="text-xl font-bold mt-2 font-roboto">Best Selling Products</h2>
                </div>
                <button
                    className="text-white bg-gradient-to-r from-[#1E88E5] to-[#1565C0] py-2 px-4 hover:bg-blue-600 transition mt-6 font-lato text-xs md:text-[11px] whitespace-nowrap transform transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-lg hover:opacity-95 active:scale-98">
                    BOOK APPOINTMENT
                </button>

            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 custom-text-spaces">
                {products.map((product) => (
                    <div key={product.id} className="relative text-left">
                        <div className="bg-gray-100 p-8 shadow-md">
                            <button className="absolute top-2 right-2 text-gray-500 hover:text-gray-700">
                                <FaRegHeart />
                            </button>
                            <button className="absolute top-8 right-2 text-gray-500 hover:text-gray-700">
                                <RxEyeOpen />
                            </button>

                            <div className="w-full h-40 bg-gray-200 mb-2 flex items-center justify-center">
                            </div>
                        </div>
                        <div className='pt-4 '>
                            <p className="font-semibold custom-text-spaces text-3xl sm:text-base md:text-sm font-poppins">{product.name}</p>
                            <p className="text-[#DB4444] font-bold custom-text-spaces font-lato text-2xl sm:text-base md:text-sm">
                                {product.price} <span className="text-gray-400 line-through">{product.originalPrice}</span>
                            </p>
                            <div className="flex items-center justify-start">
                                <span style={{ color: '#FFAD33' }} className="text-xl sm:text-base md:text-sm">
                                    ★★★★★
                                </span>
                                <span className="text-gray-500 text-sm sm:text-base md:text-sm ml-2 font-lato">({product.reviews})</span>
                            </div>
                        </div>

                    </div>
                ))}
            </div>
        </section>
    );
};

export default ProductSection;
