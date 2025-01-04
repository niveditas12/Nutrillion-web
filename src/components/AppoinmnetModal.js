import React, { useState } from 'react';
import { RxCross2 } from "react-icons/rx";

const AppoinmentModal = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-white p-6 rounded-md w-full max-w-[550px] overflow-auto max-h-screen relative">
                <h2 className="custom-text-space text-lg md:pt-0 pt-4 sm:text-xl font-bold font-lato text-gray-800 text-center md:text-left font-merriweather">
                    Book An Appointment Online!
                </h2>
                <p className="custom-text-space text-gray-500 text-center md:text-left font-lato">
                    We have the best specialists in your region. Quality, guarantee, and professionalism are our slogan!
                </p>

                <form className="space-y-4">
                    <div className="flex flex-col sm:flex-row sm:space-x-4">
                        <div className="w-full sm:w-1/2">
                            <label htmlFor="name" className="text-gray-700 text-sm font-lato">Name</label>
                            <input
                                id="name"
                                type="text"
                                placeholder="Enter your name"
                                className="w-full p-2 border border-gray-300 rounded focus:border-[#1E88E5] focus:outline-none text-sm font-lato"
                                required
                            />
                        </div>
                        <div className="w-full sm:w-1/2">
                            <label htmlFor="consultationMode" className="text-gray-700 text-sm font-lato">Mode of Consultation</label>
                            <select
                                id="consultationMode"
                                className="w-full p-2 border border-gray-300 rounded focus:border-[#1E88E5] focus:outline-none text-sm font-lato"
                                required
                            >
                                <option value="" disabled selected>Mode of Consultation</option>
                                <option value="video">Video Call</option>
                                <option value="audio">Audio</option>
                                <option value="one-to-one" disabled>One to One</option>
                            </select>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:space-x-4">
                        <div className="w-full sm:w-2/3">
                            <label htmlFor="purpose" className="text-gray-700 mb-1 text-sm font-lato">Purpose</label>
                            <input
                                id="purpose"
                                type="text"
                                placeholder="Enter the purpose"
                                className="w-full p-2 border border-gray-300 rounded focus:border-[#1E88E5] focus:outline-none text-sm font-lato"
                                required
                            />
                        </div>
                        <div className="w-full sm:w-1/3">
                            <label htmlFor="age" className="text-gray-700 mb-1 text-sm font-lato">Age</label>
                            <input
                                id="age"
                                type="number"
                                placeholder="Enter your age"
                                className="w-full p-2 border border-gray-300 rounded focus:border-[#1E88E5] focus:outline-none text-sm font-lato"
                                required
                            />
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:space-x-4">
                        <div className="w-full sm:w-1/2">
                            <label htmlFor="date" className="text-gray-700 mb-1 text-sm font-lato">Date of Appointment</label>
                            <input
                                id="date"
                                type="date"
                                className="w-full p-2 border border-gray-300 rounded focus:border-[#1E88E5] focus:outline-none text-sm font-lato"
                                required
                            />
                        </div>
                        <div className="w-full sm:w-1/2">
                            <label htmlFor="time" className="text-gray-700 mb-1 text-sm font-lato">Time of Appointment</label>
                            <input
                                id="time"
                                type="time"
                                className="w-full p-2 mb-4 border border-gray-300 rounded focus:border-[#1E88E5] focus:outline-none text-sm font-lato"
                                required
                            />
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:space-x-4">
                        <div className="w-full sm:w-1/2">
                            <label htmlFor="email" className="text-gray-700 mb-1 text-sm font-lato">Email Address</label>
                            <input
                                id="email"
                                type="email"
                                placeholder="Enter your email"
                                className="w-full p-2 border border-gray-300 mb-4 sm:mb-0 rounded focus:border-[#1E88E5] focus:outline-none text-sm font-lato"
                            />
                        </div>
                        <div className="w-full sm:w-1/2">
                            <label htmlFor="phone" className="text-gray-700 mb-1 text-sm font-lato">Phone Number</label>
                            <div className="relative">
                                <input
                                    id="phone"
                                    type="tel"
                                    placeholder="Enter your phone number"
                                    className="w-full p-2 border border-gray-300 rounded focus:border-[#1E88E5] focus:outline-none text-sm font-lato"
                                    required
                                />
                                <button
                                    type="button"
                                    className="absolute right-3 top-2 text-[#1E88E5] text-sm font-lato"
                                >
                                    Verify
                                </button>
                            </div>
                        </div>
                    </div>

                    <div>
                        <label htmlFor="comments" className="text-gray-700 mb-1 text-sm font-lato">Comments</label>
                        <textarea
                            id="comments"
                            placeholder="Enter your comments"
                            className="w-full p-2 border border-gray-300 rounded focus:border-[#1E88E5] focus:outline-none font-lato"
                            required
                        />
                    </div>

                    <button type="submit" className="w-full bg-[#bf9b30] text-white py-2 rounded mt-4 font-roboto transform transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-lg hover:opacity-95 active:scale-98">
                        Submit
                    </button>
                </form>

                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-black rounded-full p-2"
                >
                    <RxCross2 size={24} />
                </button>
            </div>
        </div>
    );
};

export default AppoinmentModal;
