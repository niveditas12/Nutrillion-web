import React from 'react';

const CustomLine = () => {
  return (
    <div className="relative w-[40px] flex justify-center my-4">
      <div className="w-full h-[2px] bg-[#7C517E]"></div>
      <div className="absolute w-[4px] h-[2px] bg-[#7C517E] top-0 left-1/2 transform -translate-x-1/2"></div>
    </div>
  );
};

export default CustomLine;
