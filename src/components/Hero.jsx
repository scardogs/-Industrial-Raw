import React from 'react';
import constructionImage from '../assets/images/beautiful-view-construction-site-city-sunset.jpg';

const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <section 
      id="home"
      className="relative py-20 px-4 min-h-screen flex items-center"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${constructionImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="max-w-7xl mx-auto text-center relative z-10">
        <h1 className="text-5xl md:text-7xl font-black text-white mb-6 drop-shadow-lg">
          BUILDING THE
          <span className="text-orange-500 block drop-shadow-lg">FUTURE</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed drop-shadow-md">
          Professional construction services with industrial-grade quality. 
          From residential to commercial projects, we deliver excellence.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={() => scrollToSection('contact')}
            className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 text-lg font-bold rounded transition-all transform hover:scale-105 shadow-lg"
          >
            START PROJECT
          </button>
          <button 
            onClick={() => scrollToSection('projects')}
            className="border-2 border-white hover:bg-white text-white hover:text-gray-800 px-8 py-4 text-lg font-bold rounded transition-all shadow-lg"
          >
            VIEW PORTFOLIO
          </button>
        </div>
        
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center bg-black bg-opacity-30 backdrop-blur-sm rounded-lg p-6 border border-white border-opacity-20">
            <div className="text-4xl font-bold text-orange-500 mb-2 drop-shadow-lg">500+</div>
            <div className="text-white font-semibold drop-shadow-md">PROJECTS COMPLETED</div>
          </div>
          <div className="text-center bg-black bg-opacity-30 backdrop-blur-sm rounded-lg p-6 border border-white border-opacity-20">
            <div className="text-4xl font-bold text-orange-500 mb-2 drop-shadow-lg">25+</div>
            <div className="text-white font-semibold drop-shadow-md">YEARS EXPERIENCE</div>
          </div>
          <div className="text-center bg-black bg-opacity-30 backdrop-blur-sm rounded-lg p-6 border border-white border-opacity-20">
            <div className="text-4xl font-bold text-orange-500 mb-2 drop-shadow-lg">100%</div>
            <div className="text-white font-semibold drop-shadow-md">CLIENT SATISFACTION</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
