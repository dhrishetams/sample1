// src/components/InteractiveBackground.tsx

import React, { useRef, useEffect } from 'react';
import useMousePosition from '../hooks/useMousePosition';
import '../styles/InteractiveGradient.scss';

const InteractiveBackground: React.FC = () => {
  const backgroundRef = useRef<HTMLDivElement>(null);
  const { x, y } = useMousePosition(); // Get mouse position from the hook

  useEffect(() => {
    if (backgroundRef.current) {
      const xPos = `${(x / window.innerWidth) * 100}%`;
      const yPos = `${(y / window.innerHeight) * 100}%`;
      backgroundRef.current.style.setProperty('--mouse-x', xPos);
      backgroundRef.current.style.setProperty('--mouse-y', yPos);
    }
  }, [x, y]); // Re-run effect whenever x or y changes

  return (
    <div 
      ref={backgroundRef} 
      className="interactive-gradient-bg" 
      aria-hidden="true" 
    />
  );
};

export default InteractiveBackground;