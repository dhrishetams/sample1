// src/hooks/useMousePosition.ts

import { useState, useEffect } from 'react';

/**
 * Tracks the mouse position (X and Y coordinates) relative to the viewport.
 * @returns {{x: number, y: number}} The current mouse coordinates in pixels.
 */
const useMousePosition = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const updateMousePosition = (event: MouseEvent) => {
      // clientX/Y gives the coordinates relative to the viewport top-left corner
      setMousePosition({ x: event.clientX, y: event.clientY });
    };

    window.addEventListener('mousemove', updateMousePosition);

    // Cleanup: Remove the event listener when the component unmounts
    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
    };
  }, []);

  return mousePosition;
};

export default useMousePosition;