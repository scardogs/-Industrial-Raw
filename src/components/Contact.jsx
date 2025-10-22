import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        projectType: '',
        message: ''
      });
      
      // Reset success message after 5 seconds
      setTimeout(() => {
        setSubmitStatus('');
      }, 5000);
    }, 2000);
  };

  const contactInfo = [
    {
      icon: "📞",
      title: "Phone",
      details: ["(555) 123-4567", "(555) 987-6543"],
      description: "Call us for immediate assistance"
    },
    {
      icon: "✉️",
      title: "Email",
      details: ["info@rektconstruction.com", "projects@rektconstruction.com"],
      description: "Send us your project details"
    },
    {
      icon: "📍",
      title: "Address",
      details: ["123 Industrial Avenue", "Construction District", "City, ST 12345"],
      description: "Visit our main office"
    },
    {
      icon: "🕒",
      title: "Hours",
      details: ["Mon-Fri: 7:00 AM - 6:00 PM", "Sat: 8:00 AM - 4:00 PM", "Sun: Closed"],
      description: "Our business hours"
    }
  ];

  const projectTypes = [
    "Residential Construction",
    "Commercial Building",
    "Industrial Projects",
    "Renovation & Remodeling",
    "Project Management",
    "Consultation Services"
  ];

  return (
    <section id="contact" className="py-20 px-4 bg-black">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-orange-500 mb-6 !text-orange-500">
            CONTACT US
          </h2>
          <div className="section-divider mx-auto w-32"></div>
          <p className="text-xl text-orange-300 mt-8 max-w-3xl mx-auto">
            Ready to start your next construction project? Get in touch with our team for a free consultation and quote.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white border-2 border-gray-800 rounded-lg p-8 shadow-industrial">
            <h3 className="text-2xl font-bold text-orange-500 mb-6 !text-orange-500">Send Us a Message</h3>
            
            {submitStatus === 'success' && (
              <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-6">
                Thank you! Your message has been sent successfully. We'll get back to you within 24 hours.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field */}
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none transition-colors"
                  placeholder="Enter your full name"
                />
              </div>

              {/* Email Field */}
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none transition-colors"
                  placeholder="Enter your email address"
                />
              </div>

              {/* Phone Field */}
              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none transition-colors"
                  placeholder="Enter your phone number"
                />
              </div>

              {/* Project Type */}
              <div>
                <label htmlFor="projectType" className="block text-sm font-semibold text-gray-700 mb-2">
                  Project Type
                </label>
                <select
                  id="projectType"
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none transition-colors"
                >
                  <option value="">Select project type</option>
                  {projectTypes.map((type, index) => (
                    <option key={index} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              {/* Message Field */}
              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none transition-colors resize-vertical"
                  placeholder="Tell us about your project..."
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300 ${
                  isSubmitting
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'bg-orange-500 hover:bg-orange-600 transform hover:scale-105'
                } text-white`}
              >
                {isSubmitting ? 'Sending...' : 'SEND MESSAGE'}
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Contact Cards */}
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <div key={index} className="bg-white border-2 border-gray-800 rounded-lg p-6 shadow-industrial">
                  <div className="flex items-start space-x-4">
                    <div className="text-4xl">{info.icon}</div>
                    <div>
                      <h4 className="text-xl font-bold text-orange-500 mb-2 !text-orange-500">
                        {info.title}
                      </h4>
                      <div className="space-y-1 mb-2">
                        {info.details.map((detail, idx) => (
                          <p key={idx} className="text-gray-700 font-medium">{detail}</p>
                        ))}
                      </div>
                      <p className="text-gray-600 text-sm">{info.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Emergency Contact */}
            <div className="bg-orange-500 border-2 border-orange-600 rounded-lg p-6 text-white">
              <div className="flex items-center space-x-4 mb-4">
                <div className="text-4xl">🚨</div>
                <div>
                  <h4 className="text-xl font-bold">Emergency Contact</h4>
                  <p className="text-orange-100">24/7 Emergency Services</p>
                </div>
              </div>
              <p className="text-2xl font-bold mb-2">(555) 911-CONSTRUCTION</p>
              <p className="text-orange-100 text-sm">
                For urgent construction emergencies, safety concerns, or after-hours issues.
              </p>
            </div>

            {/* Map Placeholder */}
            <div className="bg-gray-100 border-2 border-gray-800 rounded-lg h-64 flex items-center justify-center">
              <div className="text-center text-gray-600">
                <div className="text-6xl mb-4">🗺️</div>
                <p className="text-lg font-semibold">Interactive Map</p>
                <p className="text-sm">123 Industrial Avenue, Construction District</p>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Information */}
        <div className="mt-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white border-2 border-gray-800 rounded-lg p-6 text-center shadow-industrial">
              <div className="text-5xl mb-4">⚡</div>
              <h4 className="text-xl font-bold text-orange-500 mb-3 !text-orange-500">Quick Response</h4>
              <p className="text-gray-700">
                We respond to all inquiries within 24 hours during business days.
              </p>
            </div>
            <div className="bg-white border-2 border-gray-800 rounded-lg p-6 text-center shadow-industrial">
              <div className="text-5xl mb-4">🆓</div>
              <h4 className="text-xl font-bold text-orange-500 mb-3 !text-orange-500">Free Consultation</h4>
              <p className="text-gray-700">
                Get a free initial consultation and project assessment with no obligation.
              </p>
            </div>
            <div className="bg-white border-2 border-gray-800 rounded-lg p-6 text-center shadow-industrial">
              <div className="text-5xl mb-4">📋</div>
              <h4 className="text-xl font-bold text-orange-500 mb-3 !text-orange-500">Detailed Quote</h4>
              <p className="text-gray-700">
                Receive comprehensive project quotes with transparent pricing and timelines.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
