import React, { useState, useEffect } from 'react';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      company: "Johnson Properties",
      role: "Property Developer",
      content: "REKT Construction delivered our commercial complex ahead of schedule and under budget. Their attention to detail and professional approach exceeded our expectations.",
      rating: 5,
      project: "Downtown Office Complex"
    },
    {
      id: 2,
      name: "Michael Chen",
      company: "Chen Industries",
      role: "CEO",
      content: "The industrial facility they built for us is outstanding. The quality of workmanship and adherence to safety standards was exceptional throughout the project.",
      rating: 5,
      project: "Manufacturing Facility"
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      company: "Rodriguez Homes",
      role: "Homeowner",
      content: "Our dream home renovation was handled with such care and professionalism. The team communicated clearly and delivered exactly what we envisioned.",
      rating: 5,
      project: "Luxury Home Renovation"
    },
    {
      id: 4,
      name: "David Thompson",
      company: "Thompson Enterprises",
      role: "Business Owner",
      content: "From planning to completion, REKT Construction made our retail space project seamless. Their expertise in commercial construction is unmatched.",
      rating: 5,
      project: "Shopping Center Development"
    },
    {
      id: 5,
      name: "Lisa Wang",
      company: "Wang Architecture",
      role: "Architect",
      content: "Working with REKT Construction has been a pleasure. They understand complex architectural requirements and execute them flawlessly.",
      rating: 5,
      project: "Modern Residential Complex"
    }
  ];

  // Auto-rotate carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000); // Change every 5 seconds

    return () => clearInterval(interval);
  }, [testimonials.length]);

  const goToSlide = (index) => {
    if (isAnimating || index === currentIndex) return;
    
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentIndex(index);
      setTimeout(() => {
        setIsAnimating(false);
      }, 300);
    }, 150);
  };

  const goToPrevious = () => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentIndex(currentIndex === 0 ? testimonials.length - 1 : currentIndex - 1);
      setTimeout(() => {
        setIsAnimating(false);
      }, 300);
    }, 150);
  };

  const goToNext = () => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentIndex(currentIndex === testimonials.length - 1 ? 0 : currentIndex + 1);
      setTimeout(() => {
        setIsAnimating(false);
      }, 300);
    }, 150);
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <span key={index} className="text-orange-500 text-xl">
        {index < rating ? '★' : '☆'}
      </span>
    ));
  };

  return (
    <section id="testimonials" className="py-20 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 !text-gray-900">
            CLIENT TESTIMONIALS
          </h2>
          <div className="section-divider mx-auto w-32"></div>
          <p className="text-xl text-gray-600 mt-8 max-w-3xl mx-auto">
            Hear what our satisfied clients have to say about our construction services and project delivery.
          </p>
        </div>

        {/* Testimonial Carousel */}
        <div className="relative">
          {/* Main Testimonial Card */}
          <div className={`bg-white rounded-lg shadow-industrial p-8 md:p-12 max-w-4xl mx-auto transition-all duration-500 ease-in-out transform ${
            isAnimating ? 'opacity-0 scale-95 translate-y-4' : 'opacity-100 scale-100 translate-y-0'
          }`}>
            <div className="text-center">
              {/* Stars Rating */}
              <div className={`flex justify-center mb-6 transition-all duration-300 delay-100 ${
                isAnimating ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'
              }`}>
                {renderStars(testimonials[currentIndex].rating)}
              </div>

              {/* Testimonial Content */}
              <blockquote className={`text-xl md:text-2xl text-gray-700 italic mb-8 leading-relaxed transition-all duration-300 delay-200 ${
                isAnimating ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'
              }`}>
                "{testimonials[currentIndex].content}"
              </blockquote>

              {/* Client Info */}
              <div className={`border-t border-gray-200 pt-6 transition-all duration-300 delay-300 ${
                isAnimating ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'
              }`}>
                <h4 className="text-xl font-bold text-gray-900 mb-2 !text-gray-900">
                  {testimonials[currentIndex].name}
                </h4>
                <p className="text-orange-500 font-semibold mb-1">
                  {testimonials[currentIndex].role}
                </p>
                <p className="text-gray-600 mb-2 !text-gray-600">
                  {testimonials[currentIndex].company}
                </p>
                <p className="text-sm text-gray-500 font-medium !text-gray-500">
                  Project: {testimonials[currentIndex].project}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={goToPrevious}
            disabled={isAnimating}
            className={`absolute left-4 top-1/2 transform -translate-y-1/2 bg-orange-500 hover:bg-orange-600 text-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 active:scale-95 ${
              isAnimating ? 'opacity-50 cursor-not-allowed' : 'opacity-100'
            }`}
            aria-label="Previous testimonial"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={goToNext}
            disabled={isAnimating}
            className={`absolute right-4 top-1/2 transform -translate-y-1/2 bg-orange-500 hover:bg-orange-600 text-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 active:scale-95 ${
              isAnimating ? 'opacity-50 cursor-not-allowed' : 'opacity-100'
            }`}
            aria-label="Next testimonial"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center mt-8 space-x-3">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              disabled={isAnimating}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? 'bg-orange-500 scale-125'
                  : 'bg-gray-300 hover:bg-gray-400'
              } ${isAnimating ? 'cursor-not-allowed' : 'cursor-pointer'}`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>

        {/* Testimonial Counter */}
        <div className="text-center mt-6">
          <span className="text-gray-500 font-medium">
            {currentIndex + 1} of {testimonials.length}
          </span>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
