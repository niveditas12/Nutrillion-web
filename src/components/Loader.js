import React from 'react';

const Loader = ({
  size = 12,  
  margin = 2,
  color = "#6dbe45",  
  loading = true,
  cssOverride = {},
  speedMultiplier = 1,
  width = "auto",
}) => {

  const delay = (i) => `${(i * 100) / speedMultiplier}ms`;

  if (!loading) {
    return null;
  }

  return (
    <div
      className="flex justify-center items-center min-h-screen bg-gray-100"
      style={cssOverride}
    >
      <div className="grid grid-cols-3 gap-4" style={{ margin }}>
        {[...Array(9)].map((_, i) => (
          <div
            key={i}
            className="rounded-full"
            style={{
              width: typeof size === 'number' ? `${size}px` : size,
              height: typeof size === 'number' ? `${size}px` : size,
              backgroundColor: color,
              animationDelay: delay(i),
              animationName: 'bounceScale',  
              animationDuration: '1.2s', 
              animationIterationCount: 'infinite',
            }}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default Loader;
