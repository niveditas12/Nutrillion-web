import React from 'react';

const AppointmentForm = () => {
  return (
    <section className="custom-space custom-container flex flex-col md:flex-row items-center bg-white mx-auto max-w-screen-xl">
      <div className="md:w-5/12 ">
        <div className="relative h-full bg-white-100 overflow-hidden mb-0 mr-6">
          <img
            src={require('../../src/assets/images/Appointment Online.png')}
            alt="Appointment"
            className="object-cover w-full h-full "
          />
        </div>
      </div>
      <div className="flex-grow ">
        <h2 className="text-lg md:text-xl font-bold font-lato text-gray-800 mb-1 text-center md:text-left font-roboto">
          Book An Appointment Online!
        </h2>
        <p className="text-gray-500 mb-6 text-center md:text-left font-lato">
          We have the best specialists in your region. Quality, guarantee and professionalism are our slogan!
        </p>
        <form className="space-y-2">
          <div className="flex flex-col md:flex-row md:space-x-2">
            <div className="w-full md:w-1/2 ">
              <label htmlFor="name" className="text-gray-700 text-sm font-lato">Name</label>
              <input
                id="name"
                type="text"
                placeholder="Enter your name"
                className="w-full p-2 border border-gray-300 rounded focus:border-[#1E88E5] focus:outline-none text-sm font-lato"
              />
            </div>
            <div className="w-full md:w-1/2">
              <label htmlFor="consultationMode" className="text-gray-700 text-sm font-lato">Mode of Consultation</label>
              <select id="consultationMode" className="w-full p-2 border border-gray-300 rounded focus:border-[#1E88E5] focus:outline-none text-sm font-lato">
                <option>Mode of Consultation</option>
                <option>Video Call</option>
                <option>In-Person</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:space-x-2">
            <div className="w-full md:w-2/3">
              <label htmlFor="purpose" className="text-gray-700 mb-1 text-sm font-lato">Purpose</label>
              <input
                id="purpose"
                type="text"
                placeholder="Enter the purpose"
                className="w-full p-2 border border-gray-300 rounded focus:border-[#1E88E5] focus:outline-none text-sm font-lato"
              />
            </div>
            <div className="w-full md:w-1/3">
              <label htmlFor="age" className="text-gray-700 mb-1 text-sm font-lato">Age</label>
              <input
                id="age"
                type="number"
                placeholder="Enter your age"
                className="w-full p-2 border border-gray-300 rounded focus:border-[#1E88E5] focus:outline-none text-sm font-lato"
              />
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:space-x-2">
            <div className="w-full md:w-1/2">
              <label htmlFor="date" className="text-gray-700 mb-1 text-sm font-lato">Date of Appointment</label>
              <input
                id="date"
                type="date"
                className="w-full p-2 border border-gray-300 rounded focus:border-[#1E88E5] focus:outline-none text-sm font-lato"
              />
            </div>
            <div className="w-full md:w-1/2">
              <label htmlFor="time" className="text-gray-700 mb-1 text-sm font-lato">Time of Appointment</label>
              <input
                id="time"
                type="time"
                className="w-full p-2 border border-gray-300 rounded focus:border-[#1E88E5] focus:outline-none text-sm font-lato"
              />
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:space-x-2">
            <div className="w-full md:w-1/2">
              <label htmlFor="email" className="text-gray-700 mb-1 text-sm font-lato">Email Address</label>
              <input
                id="email"
                type="email"
                placeholder="Enter your email"
                className="w-full p-2 border border-gray-300 rounded focus:border-[#1E88E5] focus:outline-none text-sm font-lato"
              />
            </div>
            <div className="w-full md:w-1/2">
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

          <button type="submit" className="w-full bg-[#1E88E5] text-white py-2 rounded mt-2 font-roboto">
            Submit
          </button>
        </form>

      </div>
    </section>
  );
};

export default AppointmentForm;
