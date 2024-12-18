import React from "react";
import { FaPersonRunning } from "react-icons/fa6";

const Loader = ({ size = 500, color = "#6dbe45", loading = true, cssOverride = {} }) => {
  if (!loading) {
    return null;
  }

  const iconSize = size * 5; 

  return (
    <div
      className="flex justify-center items-center min-h-screen bg-gray-100"
      style={cssOverride}
    >
      <div className="relative" style={{ width: size, height: size }}>
        <FaPersonRunning
          style={{
            color: color,
            position: "absolute",
            animation: "run 1s linear infinite",  
            fontSize: `${iconSize}px`,
          }}
        />
      </div>

      <style>{`
        @keyframes run {
          0%, 100% { 
            transform: translateY(0); 
          }
          50% { 
            transform: translateY(-30px); 
          }
        }
      `}</style>
    </div>
  );
};

export default Loader;
