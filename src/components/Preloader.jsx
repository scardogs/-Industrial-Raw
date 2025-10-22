import React, { useState, useEffect } from 'react';

const Preloader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [loadingText, setLoadingText] = useState('INITIALIZING...');

  const loadingMessages = [
    'INITIALIZING...',
    'LOADING ASSETS...',
    'PREPARING SITE...',
    'FINALIZING...',
    'READY!'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            onComplete();
          }, 500);
          return 100;
        }
        return prev + 2;
      });
    }, 50);

    return () => clearInterval(interval);
  }, [onComplete]);

  useEffect(() => {
    const messageInterval = setInterval(() => {
      setLoadingText(prev => {
        const currentIndex = loadingMessages.indexOf(prev);
        const nextIndex = (currentIndex + 1) % loadingMessages.length;
        return loadingMessages[nextIndex];
      });
    }, 800);

    return () => clearInterval(messageInterval);
  }, []);

  return (
    <div className="fixed inset-0 z-50 steel-texture flex items-center justify-center">
      {/* Background Pattern */}
      <div className="absolute inset-0 concrete-bg opacity-20"></div>
      
      {/* Main Preloader Content */}
      <div className="relative z-10 text-center">
        {/* Company Logo */}
        <div className="mb-8">
          <div className="w-20 h-20 bg-orange-500 rounded-lg flex items-center justify-center mx-auto mb-4 shadow-industrial construction-pulse steel-shine">
            <span className="text-white font-black text-3xl">C</span>
          </div>
          <h1 className="text-white text-2xl font-black tracking-wider">
            REKT CONSTRUCTION
          </h1>
        </div>

        {/* Progress Bar Container */}
        <div className="w-80 mx-auto mb-6">
          <div className="bg-gray-600 h-2 rounded-full overflow-hidden border border-gray-500">
            <div 
              className="h-full bg-gradient-to-r from-orange-500 to-orange-600 transition-all duration-100 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Progress Percentage */}
        <div className="text-white text-3xl font-bold mb-4">
          {progress}%
        </div>

        {/* Loading Message */}
        <div className="text-gray-300 text-lg font-semibold tracking-wider mb-8">
          {loadingText}
        </div>

        {/* Industrial Elements */}
        <div className="flex justify-center space-x-4">
          <div className="w-2 h-8 bg-orange-500 animate-pulse"></div>
          <div className="w-2 h-8 bg-orange-500 animate-pulse" style={{ animationDelay: '0.2s' }}></div>
          <div className="w-2 h-8 bg-orange-500 animate-pulse" style={{ animationDelay: '0.4s' }}></div>
        </div>

        {/* Construction Icons Animation */}
        <div className="mt-8 flex justify-center space-x-6">
          <div className="text-4xl animate-bounce">🏗️</div>
          <div className="text-4xl animate-bounce" style={{ animationDelay: '0.1s' }}>🔨</div>
          <div className="text-4xl animate-bounce" style={{ animationDelay: '0.2s' }}>⚙️</div>
        </div>
      </div>

      {/* Corner Decorative Elements */}
      <div className="absolute top-8 left-8 w-16 h-16 border-2 border-orange-500 rotate-45 opacity-30"></div>
      <div className="absolute top-8 right-8 w-16 h-16 border-2 border-orange-500 rotate-45 opacity-30"></div>
      <div className="absolute bottom-8 left-8 w-16 h-16 border-2 border-orange-500 rotate-45 opacity-30"></div>
      <div className="absolute bottom-8 right-8 w-16 h-16 border-2 border-orange-500 rotate-45 opacity-30"></div>
    </div>
  );
};

export default Preloader;
