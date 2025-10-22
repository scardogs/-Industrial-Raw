import React, { useState, useEffect } from 'react';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Handle escape key to close modal
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape' && isModalOpen) {
        closeProjectModal();
      }
    };

    if (isModalOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isModalOpen]);

  const projects = [
    {
      id: 1,
      title: "Downtown Office Complex",
      category: "commercial",
      type: "Commercial Building",
      location: "Downtown District",
      year: "2024",
      duration: "18 months",
      size: "50,000 sq ft",
      description: "Modern 12-story office complex with sustainable design features, including green roofing and energy-efficient systems.",
      image: "🏢",
      features: ["LEED Certified", "Green Roof", "Smart Building Systems", "Underground Parking"],
      status: "Completed"
    },
    {
      id: 2,
      title: "Luxury Residential Tower",
      category: "residential",
      type: "High-Rise Residential",
      location: "Waterfront District",
      year: "2023",
      duration: "24 months",
      size: "35,000 sq ft",
      description: "Premium residential tower with panoramic city views, featuring luxury amenities and modern finishes.",
      image: "🏗️",
      features: ["Panoramic Views", "Luxury Amenities", "Smart Home Systems", "Rooftop Garden"],
      status: "Completed"
    },
    {
      id: 3,
      title: "Industrial Manufacturing Plant",
      category: "industrial",
      type: "Industrial Facility",
      location: "Industrial Zone",
      year: "2024",
      duration: "12 months",
      size: "75,000 sq ft",
      description: "State-of-the-art manufacturing facility with advanced automation systems and sustainable energy solutions.",
      image: "🏭",
      features: ["Automation Systems", "Solar Panels", "Waste Management", "Safety Systems"],
      status: "In Progress"
    },
    {
      id: 4,
      title: "Shopping Center Development",
      category: "commercial",
      type: "Retail Complex",
      location: "Suburban Area",
      year: "2023",
      duration: "15 months",
      size: "40,000 sq ft",
      description: "Modern shopping center with anchor stores, restaurants, and entertainment facilities.",
      image: "🛍️",
      features: ["Anchor Stores", "Food Court", "Entertainment Zone", "Parking Garage"],
      status: "Completed"
    },
    {
      id: 5,
      title: "Custom Home Renovation",
      category: "residential",
      type: "Home Renovation",
      location: "Historic District",
      year: "2024",
      duration: "8 months",
      size: "3,500 sq ft",
      description: "Complete renovation of historic home preserving original character while adding modern amenities.",
      image: "🏠",
      features: ["Historic Preservation", "Modern Kitchen", "Smart Technology", "Energy Efficiency"],
      status: "Completed"
    },
    {
      id: 6,
      title: "Warehouse Distribution Center",
      category: "industrial",
      type: "Distribution Facility",
      location: "Logistics Hub",
      year: "2024",
      duration: "10 months",
      size: "60,000 sq ft",
      description: "Efficient distribution center with automated sorting systems and climate-controlled storage.",
      image: "📦",
      features: ["Automated Sorting", "Climate Control", "Loading Docks", "Security Systems"],
      status: "In Progress"
    }
  ];

  const categories = [
    { id: 'all', name: 'All Projects' },
    { id: 'residential', name: 'Residential' },
    { id: 'commercial', name: 'Commercial' },
    { id: 'industrial', name: 'Industrial' }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed':
        return 'bg-green-500';
      case 'In Progress':
        return 'bg-orange-500';
      default:
        return 'bg-gray-500';
    }
  };

  const openProjectModal = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const closeProjectModal = () => {
    setSelectedProject(null);
    setIsModalOpen(false);
  };

  return (
    <section id="projects" className="py-20 px-4 bg-gradient-to-br from-gray-50 to-gray-100 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px'
        }}></div>
      </div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block relative">
            <h2 className="text-4xl md:text-6xl font-black text-gray-900 mb-6 !text-gray-900 relative z-10">
              OUR PROJECTS
            </h2>
            <div className="absolute -top-2 -left-2 -right-2 -bottom-2 bg-orange-500 opacity-20 rounded-lg transform rotate-1"></div>
          </div>
          <div className="section-divider mx-auto w-32 mb-8"></div>
          <p className="text-xl text-gray-600 mt-8 max-w-3xl mx-auto leading-relaxed">
            Explore our portfolio of successful construction projects across residential, commercial, and industrial sectors.
          </p>
          
          {/* Project Counter */}
          <div className="mt-8 flex justify-center">
            <div className="bg-white border-2 border-gray-800 rounded-full px-6 py-3 shadow-industrial">
              <span className="text-orange-500 font-bold text-lg">{projects.length}</span>
              <span className="text-gray-700 font-semibold ml-2">Projects Completed</span>
            </div>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveFilter(category.id)}
              className={`px-8 py-4 rounded-full font-bold transition-all duration-300 transform hover:scale-105 shadow-lg ${
                activeFilter === category.id
                  ? 'bg-orange-500 text-white shadow-orange-500/50 scale-105'
                  : 'bg-white text-gray-700 hover:bg-orange-100 border-2 border-gray-300 hover:border-orange-300'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div 
              key={project.id} 
              className="group bg-white border-2 border-gray-800 rounded-xl p-6 shadow-industrial hover:shadow-industrial-lg transition-all duration-500 transform hover:-translate-y-2 hover:scale-105"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Project Image with Overlay */}
              <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg h-48 flex items-center justify-center text-8xl mb-6 overflow-hidden group-hover:from-orange-100 group-hover:to-orange-200 transition-all duration-300">
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300"></div>
                <div className="relative z-10 group-hover:scale-110 transition-transform duration-300">
                  {project.image}
                </div>
                
                {/* Status Badge */}
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 rounded-full text-white text-sm font-bold shadow-lg ${getStatusColor(project.status)}`}>
                    {project.status}
                  </span>
                </div>
                
                {/* Year Badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white bg-opacity-90 text-gray-800 text-sm font-bold rounded-full shadow-lg">
                    {project.year}
                  </span>
                </div>
              </div>

              {/* Project Title */}
              <h3 className="text-xl font-bold text-gray-900 mb-3 !text-gray-900 group-hover:text-orange-500 transition-colors duration-300">
                {project.title}
              </h3>

              {/* Project Type */}
              <p className="text-orange-500 font-semibold mb-4 text-lg">{project.type}</p>

              {/* Project Details */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center text-sm text-gray-600">
                  <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>
                  <span className="font-medium">Location: </span>
                  <span className="ml-1">{project.location}</span>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>
                  <span className="font-medium">Duration: </span>
                  <span className="ml-1">{project.duration}</span>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>
                  <span className="font-medium">Size: </span>
                  <span className="ml-1">{project.size}</span>
                </div>
              </div>

              {/* Project Description */}
              <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
                {project.description}
              </p>

              {/* Project Features */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-800 mb-3">Key Features:</h4>
                <div className="flex flex-wrap gap-2">
                  {project.features.slice(0, 3).map((feature, idx) => (
                    <span key={idx} className="px-3 py-1 bg-gradient-to-r from-orange-100 to-orange-200 text-orange-800 text-xs rounded-full font-medium">
                      {feature}
                    </span>
                  ))}
                  {project.features.length > 3 && (
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full font-medium">
                      +{project.features.length - 3} more
                    </span>
                  )}
                </div>
              </div>

              {/* View Details Button */}
              <button 
                onClick={() => openProjectModal(project)}
                className="w-full bg-gradient-to-r from-gray-800 to-gray-900 hover:from-orange-500 hover:to-orange-600 text-white py-3 px-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                VIEW DETAILS
              </button>
            </div>
          ))}
        </div>

        {/* Project Statistics */}
        <div className="mt-20">
          <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl p-8 text-white shadow-2xl">
            <h3 className="text-3xl font-black text-center mb-8">Project Statistics</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-5xl font-bold mb-2">{projects.length}</div>
                <div className="text-orange-100 font-semibold text-lg">Total Projects</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold mb-2">
                  {projects.filter(p => p.status === 'Completed').length}
                </div>
                <div className="text-orange-100 font-semibold text-lg">Completed</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold mb-2">
                  {projects.filter(p => p.status === 'In Progress').length}
                </div>
                <div className="text-orange-100 font-semibold text-lg">In Progress</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold mb-2">100%</div>
                <div className="text-orange-100 font-semibold text-lg">Client Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Project Details Modal */}
      {isModalOpen && selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex justify-between items-center p-6 border-b border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900 !text-gray-900">
                {selectedProject.title}
              </h3>
              <button
                onClick={closeProjectModal}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6">
              {/* Project Image */}
              <div className="bg-gray-100 rounded-lg h-64 flex items-center justify-center text-8xl mb-6">
                {selectedProject.image}
              </div>

              {/* Project Status and Year */}
              <div className="flex justify-between items-center mb-6">
                <span className={`px-4 py-2 rounded-full text-white font-semibold ${getStatusColor(selectedProject.status)}`}>
                  {selectedProject.status}
                </span>
                <span className="text-gray-500 font-medium">{selectedProject.year}</span>
              </div>

              {/* Project Type */}
              <p className="text-orange-500 font-semibold text-lg mb-4">{selectedProject.type}</p>

              {/* Project Description */}
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                {selectedProject.description}
              </p>

              {/* Project Details Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-800 mb-2">Project Details</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Location:</span>
                      <span className="font-medium text-gray-900">{selectedProject.location}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Duration:</span>
                      <span className="font-medium text-gray-900">{selectedProject.duration}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Size:</span>
                      <span className="font-medium text-gray-900">{selectedProject.size}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-800 mb-2">Key Features</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.features.map((feature, index) => (
                      <span key={index} className="px-3 py-1 bg-orange-100 text-orange-700 text-sm rounded-full">
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Additional Information */}
              <div className="bg-orange-50 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-800 mb-2">Project Highlights</h4>
                <ul className="text-gray-700 space-y-1">
                  <li>• Completed on time and within budget</li>
                  <li>• Exceeded client expectations for quality</li>
                  <li>• Implemented sustainable construction practices</li>
                  <li>• Maintained highest safety standards throughout</li>
                </ul>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex justify-end p-6 border-t border-gray-200">
              <button
                onClick={closeProjectModal}
                className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded font-semibold transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
