import React from 'react';

const Services = () => {
  const services = [
    {
      title: "RESIDENTIAL CONSTRUCTION",
      description: "Custom homes, renovations, and residential projects with attention to detail and quality craftsmanship.",
      icon: "🏠"
    },
    {
      title: "COMMERCIAL BUILDING",
      description: "Office buildings, retail spaces, and commercial facilities built to meet business requirements.",
      icon: "🏢"
    },
    {
      title: "INDUSTRIAL PROJECTS",
      description: "Warehouses, manufacturing facilities, and industrial complexes with robust construction standards.",
      icon: "🏭"
    },
    {
      title: "RENOVATION & REMODELING",
      description: "Transform existing spaces with modern design and updated functionality for any property type.",
      icon: "🔨"
    },
    {
      title: "PROJECT MANAGEMENT",
      description: "Complete project oversight from planning to completion, ensuring timelines and budgets are met.",
      icon: "📋"
    },
    {
      title: "CONSULTATION SERVICES",
      description: "Expert advice on construction feasibility, design optimization, and project planning.",
      icon: "💡"
    }
  ];

  return (
    <section id="services" className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 !text-gray-900">
            OUR SERVICES
          </h2>
          <div className="section-divider mx-auto w-32"></div>
          <p className="text-xl text-gray-600 mt-8 max-w-3xl mx-auto">
            Comprehensive construction solutions tailored to your specific needs and requirements.
          </p>
        </div>
        
        <div className="construction-grid">
          {services.map((service, index) => (
            <div key={index} className="industrial-card text-center">
              <div className="text-6xl mb-6">{service.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-4 !text-gray-900">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
