import React, { useState, useEffect } from 'react';

const CustomCursor = () => {
  const [position, setPosition] = useState({ top: '50%', left: '50%' });
  const [isExpanding, setIsExpanding] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({
        top: e.pageY - 10 + 'px', 
        left: e.pageX - 10 + 'px'
      });
    };

    const handleMouseClick = () => {
      setIsExpanding(true);
      setTimeout(() => setIsExpanding(false), 500);
    };

    // Attach event listeners
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('click', handleMouseClick);

    // Clean up event listeners on unmount
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('click', handleMouseClick);
    };
  }, []);

  return (
    <div
      className={`cursor ${isExpanding ? 'expand' : ''}`}
      style={{ top: position.top, left: position.left }}
    />
  );
};

export default CustomCursor;
