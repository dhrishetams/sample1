// src/components/LottieAnimation.tsx (Revised)

import React from 'react';
import Lottie from 'react-lottie';

const LottieAnimation: React.FC = () => {
  const defaultOptions = {
    loop: true,
    autoplay: true,
    animationData: undefined, 

  };

  return (
    <Lottie 
      options={{...defaultOptions, animationData: undefined}}
      isStopped={false}
      isPaused={false}
      height={300}
      width={300}
    />
  );
};

export default LottieAnimation;

