// src/App.tsx

import React from 'react';
import InteractiveBackground from '../src/Components/InteractiveBackground';
import LottieAnimation from '../src/Components/LottieAnimations';
import './styles/App.scss'; 

const App: React.FC = () => {
  return (
    <>
      <InteractiveBackground /> 
      <LottieAnimation />
              
    </>
  );
};

export default App;