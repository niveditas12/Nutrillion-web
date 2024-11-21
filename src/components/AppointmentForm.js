import React from 'react';

const AppointmentForm = () => {
  return (
    <section className=" custom-space flex flex-col md:flex-row items-center bg-white mx-auto max-w-screen-xl main-padding-mobiles">
      <div className="md:w-5/12 relative mb-8 md:mb-0">
        <div className="relative h-full bg-white-100 overflow-hidden mb-0 mr-6">
          <img
            src={require('../../src/assets/images/Appointment Online.png')}
            alt="Appointment"
            className="object-cover w-full md:w-auto h-full"
          />
          <div className="absolute bottom-1 left-0 bg-[#2B343B] text-white px-7 py-1 font-prata border-l-8 border-[#9DCA00] flex flex-col items-start">
            <div>15 Years</div>
            <div className="font-lato text-sm">Experience</div>
          </div>
        </div>
      </div>

      <div className="flex-grow main-padding-mobiless">
        <h2 className="custom-text-space text-lg sm:text-xl font-bold font-lato text-gray-800 text-center md:text-left font-roboto ">
          Book An Appointment Online!
        </h2>
        <p className="custom-text-space text-gray-500 text-center md:text-left font-lato">
          We have the best specialists in your region. Quality, guarantee and professionalism are our slogan!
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
              />
            </div>
            <div className="w-full sm:w-1/2">
              <label htmlFor="consultationMode" className="text-gray-700 text-sm font-lato">Mode of Consultation</label>
              <select id="consultationMode" className="w-full p-2 border border-gray-300 rounded focus:border-[#1E88E5] focus:outline-none text-sm font-lato">
                <option>Mode of Consultation</option>
                <option>Video Call</option>
                <option>In-Person</option>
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
              />
            </div>
            <div className="w-full sm:w-1/3">
              <label htmlFor="age" className="text-gray-700 mb-1 text-sm font-lato">Age</label>
              <input
                id="age"
                type="number"
                placeholder="Enter your age"
                className="w-full p-2 border border-gray-300 rounded focus:border-[#1E88E5] focus:outline-none text-sm font-lato"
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
              />
            </div>
            <div className="w-full sm:w-1/2">
              <label htmlFor="time" className="text-gray-700 mb-1 text-sm font-lato">Time of Appointment</label>
              <input
                id="time"
                type="time"
                className="w-full p-2 border border-gray-300 rounded focus:border-[#1E88E5] focus:outline-none text-sm font-lato"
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
                className="w-full p-2 border border-gray-300 rounded focus:border-[#1E88E5] focus:outline-none text-sm font-lato"
              />
            </div>
            <div className="w-full sm:w-1/2">
              <label htmlFor="phone" className="text-gray-700 mb-1 text-sm font-lato">Phone Number</label>
              <input
                id="phone"
                type="tel"
                placeholder="Enter your phone number"
                className="w-full p-2 border border-gray-300 rounded focus:border-[#1E88E5] focus:outline-none text-sm font-lato"
              />
            </div>
          </div>

          <div>
            <label htmlFor="comments" className="text-gray-700 mb-1 text-sm font-lato">Comments</label>
            <textarea
              id="comments"
              placeholder="Enter your comments"
              className="w-full p-2 border border-gray-300 rounded h-20 focus:border-[#1E88E5] focus:outline-none font-lato"
            />
          </div>
          <button type="submit" className="w-full bg-gradient-to-r from-[#1E88E5] to-[#1565C0] text-white py-2 rounded mt-4 font-roboto transform transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-lg hover:opacity-95 active:scale-98">
            Submit
          </button>
        </form>
      </div>
    </section>
  );
};

export default AppointmentForm;
