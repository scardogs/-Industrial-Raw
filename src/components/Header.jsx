import React, { useState } from 'react';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 steel-texture text-white py-4 px-4 shadow-industrial backdrop-blur-md bg-opacity-95">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xl">C</span>
          </div>
          <h1 className="text-base font-medium font-sans tracking-wide">REKT CONSTRUCTION</h1>
        </div>
        
        <nav className="hidden md:flex space-x-8">
          <a href="#home" className="hover:text-orange-400 transition-colors font-medium tracking-wide">HOME</a>
          <a href="#services" className="hover:text-orange-400 transition-colors font-medium tracking-wide">SERVICES</a>
          <a href="#projects" className="hover:text-orange-400 transition-colors font-medium tracking-wide">PROJECTS</a>
          <a href="#about" className="hover:text-orange-400 transition-colors font-medium tracking-wide">ABOUT</a>
          <a href="#contact" className="hover:text-orange-400 transition-colors font-medium tracking-wide">CONTACT</a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMobileMenu}
          className="md:hidden flex flex-col items-center justify-center w-8 h-8 space-y-1"
          aria-label="Toggle mobile menu"
        >
          <span className={`w-6 h-0.5 bg-white transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
          <span className={`w-6 h-0.5 bg-white transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
          <span className={`w-6 h-0.5 bg-white transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden absolute top-full left-0 right-0 steel-texture shadow-industrial transition-all duration-300 ${isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
        <nav className="flex flex-col py-4">
          <a 
            href="#home" 
            onClick={closeMobileMenu}
            className="px-6 py-3 hover:text-orange-400 hover:bg-white hover:bg-opacity-10 transition-colors font-medium tracking-wide border-b border-white border-opacity-20"
          >
            HOME
          </a>
          <a 
            href="#services" 
            onClick={closeMobileMenu}
            className="px-6 py-3 hover:text-orange-400 hover:bg-white hover:bg-opacity-10 transition-colors font-medium tracking-wide border-b border-white border-opacity-20"
          >
            SERVICES
          </a>
          <a 
            href="#projects" 
            onClick={closeMobileMenu}
            className="px-6 py-3 hover:text-orange-400 hover:bg-white hover:bg-opacity-10 transition-colors font-medium tracking-wide border-b border-white border-opacity-20"
          >
            PROJECTS
          </a>
          <a 
            href="#about" 
            onClick={closeMobileMenu}
            className="px-6 py-3 hover:text-orange-400 hover:bg-white hover:bg-opacity-10 transition-colors font-medium tracking-wide border-b border-white border-opacity-20"
          >
            ABOUT
          </a>
          <a 
            href="#contact" 
            onClick={closeMobileMenu}
            className="px-6 py-3 hover:text-orange-400 hover:bg-white hover:bg-opacity-10 transition-colors font-medium tracking-wide"
          >
            CONTACT
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
