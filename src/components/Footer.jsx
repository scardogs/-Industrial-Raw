import React from 'react';

const Footer = () => {
  return (
    <footer className="steel-texture text-white py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">C</span>
              </div>
              <h3 className="text-xl font-bold">CONSTRUCTION CO.</h3>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Building excellence since 1998. Professional construction services with industrial-grade quality.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-4">SERVICES</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#" className="hover:text-orange-400 transition-colors">Residential</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Commercial</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Industrial</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Renovation</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-4">COMPANY</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#" className="hover:text-orange-400 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Our Team</a></li>
              
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-4">CONTACT</h4>
            <div className="space-y-2 text-gray-300">
              <p>📞 (555) 123-4567</p>
              <p>✉️ info@constructionco.com</p>
              <p>📍 123 Industrial Ave, City, ST 12345</p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-600 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Construction Co. All rights reserved. | Built with Industrial Excellence</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
