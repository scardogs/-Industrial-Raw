import { useState, useEffect } from 'react';

const usePreloader = (minLoadingTime = 2000) => {
  const [isLoading, setIsLoading] = useState(true);
  const [isPreloaderComplete, setIsPreloaderComplete] = useState(false);

  useEffect(() => {
    // Simulate minimum loading time for better UX
    const timer = setTimeout(() => {
      setIsPreloaderComplete(true);
    }, minLoadingTime);

    return () => clearTimeout(timer);
  }, [minLoadingTime]);

  const handlePreloaderComplete = () => {
    setIsLoading(false);
  };

  return {
    isLoading: isLoading && !isPreloaderComplete,
    handlePreloaderComplete
  };
};

export default usePreloader;
