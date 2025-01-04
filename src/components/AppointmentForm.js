import React, { useState, useEffect, useRef } from 'react'; 
import LazyLoader from './LazyLoader';  

const AppointmentForm = () => {   
  const [phone, setPhone] = useState('');   
  const [isVerified, setIsVerified] = useState(false);   
  const [error, setError] = useState('');   
  const [inView, setInView] = useState(false);  
  const [time, setTime] = useState('');  
  
  const headingRef = useRef(null);   

  const validatePhoneNumber = (phoneNumber) => {     
    const regex = /^[0-9]{10}$/;     
    return regex.test(phoneNumber);   
  };    

  const handleVerify = () => {     
    if (validatePhoneNumber(phone)) {       
      setIsVerified(true);       
      setError('');     
    } else {       
      setIsVerified(false);       
      setError('Invalid phone number. Please enter a valid 10-digit number.');     
    }   
  };    

  useEffect(() => {     
    const observer = new IntersectionObserver(       
      (entries) => {         
        const entry = entries[0];         
        if (entry.isIntersecting) {           
          setInView(true);         
        }       
      },       
      { threshold: 0.5 }     
    );      

    if (headingRef.current) {       
      observer.observe(headingRef.current);     
    }      

    return () => {       
      if (headingRef.current) {         
        observer.unobserve(headingRef.current);       
      }     
    };   
  }, []);  

  const currentDate = new Date().toISOString().split('T')[0];

  const timeOptions = [];
  for (let hour = 10; hour <= 19; hour++) {
    const suffix = hour < 12 ? 'AM' : 'PM';
    const formattedHour = hour > 12 ? hour - 12 : hour; 
    timeOptions.push(`${formattedHour}:00 ${suffix}`);
  }

  const handleTimeChange = (e) => {
    const selectedTime = e.target.value;
    setTime(selectedTime);
    setError('');
  };

  return (     
    <section className="custom-padding xl-screen-padding pt-80 pb-80 flex flex-col md:flex-row items-center bg-white mx-auto container-tab">       
      <div className="flex-grow w-full md:w-5/12 image-container-tab">         
        <LazyLoader           
          src={require('../../src/assets/images/appoinment.png')}           
          alt="Appointment"           
          placeholder="#f0f0f0"           
          className=""         
        />       
      </div>        

      <div className="flex-grow w-full md:w-7/12 md:pl-12 content-container-tab space-left-extra space-left-extra-top">         
        <h2           
          ref={headingRef}           
          className={`custom-text-space text-lg md:pt-0 pt-4 sm:text-xl font-bold font-lato text-gray-800 text-center md:text-left font-merriweather ${inView ? 'typewriter-effect' : '' }`}         
        >           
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
                min={currentDate}    
              />             
            </div>             
            <div className="w-full sm:w-1/2">               
              <label htmlFor="time" className="text-gray-700 mb-1 text-sm font-lato">Time of Appointment</label>               
              <select 
                id="time"
                className="w-full p-2 mb-4 border border-gray-300 rounded focus:border-[#1E88E5] focus:outline-none text-sm font-lato"
                value={time}
                onChange={handleTimeChange}
                required
              >
                <option value="" disabled selected>Select Time</option>
                {timeOptions.map((timeOption, index) => (
                  <option key={index} value={timeOption}>{timeOption}</option>
                ))}
              </select>
              {error && <p className="text-red-500 text-xs mt-2">{error}</p>}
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
                  value={phone}                   
                  onChange={(e) => setPhone(e.target.value)}                   
                  required                 
                />                 
                <button                   
                  type="button"                   
                  onClick={handleVerify}                   
                  className="absolute right-3 top-2 text-[#1E88E5] text-sm font-lato"                 
                >                   
                  Verify                 
                </button>               
              </div>               
              {error && <p className="text-red-500 text-xs mt-2">{error}</p>}               
              {isVerified && <p className="text-green-500 text-xs mt-2">Phone number verified successfully!</p>}             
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
      </div>     
    </section>   
  ); 
};

export default AppointmentForm;
