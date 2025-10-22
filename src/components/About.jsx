import React from 'react';

const About = () => {
  const teamMembers = [
    {
      id: 1,
      name: "John Smith",
      position: "CEO & Founder",
      experience: "25+ years",
      image: "👨‍💼",
      bio: "John founded REKT Construction in 1998 with a vision to deliver exceptional construction services. With over 25 years in the industry, he leads our company with expertise and passion.",
      specialties: ["Strategic Planning", "Project Management", "Business Development"]
    },
    {
      id: 2,
      name: "Sarah Johnson",
      position: "Chief Operations Officer",
      experience: "20+ years",
      image: "👩‍💼",
      bio: "Sarah oversees all operational aspects of our projects, ensuring quality and efficiency. Her attention to detail and leadership skills drive our success.",
      specialties: ["Operations Management", "Quality Control", "Team Leadership"]
    },
    {
      id: 3,
      name: "Michael Chen",
      position: "Lead Architect",
      experience: "18+ years",
      image: "👨‍🎨",
      bio: "Michael brings innovative design solutions to every project. His architectural expertise and creative vision help us deliver outstanding results.",
      specialties: ["Architectural Design", "Project Planning", "Innovation"]
    },
    {
      id: 4,
      name: "Emily Rodriguez",
      position: "Safety Director",
      experience: "15+ years",
      image: "👩‍🔧",
      bio: "Emily ensures the highest safety standards across all our projects. Her commitment to safety has earned us recognition in the industry.",
      specialties: ["Safety Management", "Risk Assessment", "Compliance"]
    },
    {
      id: 5,
      name: "David Thompson",
      position: "Project Manager",
      experience: "12+ years",
      image: "👨‍🔨",
      bio: "David manages complex construction projects from start to finish. His organizational skills and client communication ensure successful project delivery.",
      specialties: ["Project Management", "Client Relations", "Timeline Management"]
    },
    {
      id: 6,
      name: "Lisa Wang",
      position: "Quality Assurance Manager",
      experience: "10+ years",
      image: "👩‍🔍",
      bio: "Lisa maintains our high quality standards through rigorous inspection and testing. Her expertise ensures every project meets our excellence criteria.",
      specialties: ["Quality Assurance", "Inspection", "Standards Compliance"]
    }
  ];

  const values = [
    {
      icon: "🏗️",
      title: "Quality Excellence",
      description: "We never compromise on quality. Every project is built to the highest standards using premium materials and skilled craftsmanship."
    },
    {
      icon: "⏰",
      title: "Timely Delivery",
      description: "We understand the importance of deadlines. Our project management ensures timely completion without sacrificing quality."
    },
    {
      icon: "🛡️",
      title: "Safety First",
      description: "Safety is our top priority. We maintain the highest safety standards and provide comprehensive training to all team members."
    },
    {
      icon: "🤝",
      title: "Client Partnership",
      description: "We build lasting relationships with our clients through transparent communication and exceptional service delivery."
    },
    {
      icon: "🌱",
      title: "Sustainability",
      description: "We're committed to sustainable construction practices that minimize environmental impact while maximizing efficiency."
    },
    {
      icon: "💡",
      title: "Innovation",
      description: "We embrace new technologies and innovative construction methods to deliver cutting-edge solutions."
    }
  ];

  const achievements = [
    { number: "500+", label: "Projects Completed" },
    { number: "25+", label: "Years Experience" },
    { number: "100%", label: "Client Satisfaction" },
    { number: "50+", label: "Team Members" },
    { number: "15+", label: "Industry Awards" },
    { number: "0", label: "Safety Incidents" }
  ];

  return (
    <section id="about" className="py-20 px-4 bg-black">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-orange-500 mb-6 !text-orange-500">
            ABOUT REKT CONSTRUCTION
          </h2>
          <div className="section-divider mx-auto w-32"></div>
          <p className="text-xl text-orange-300 mt-8 max-w-3xl mx-auto">
            Building excellence since 1998. We are a leading construction company dedicated to delivering exceptional projects across residential, commercial, and industrial sectors.
          </p>
        </div>

        {/* Company Story */}
        <div className="mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-orange-500 mb-6 !text-orange-500">Our Story</h3>
              <div className="space-y-4 text-orange-300 leading-relaxed">
                <p>
                  Founded in 1998 by John Smith, REKT Construction began as a small residential construction company with a simple mission: to build quality homes that families could be proud of. What started as a local business has grown into one of the region's most trusted construction companies.
                </p>
                <p>
                  Over the past 25+ years, we've expanded our services to include commercial and industrial projects, always maintaining our commitment to quality, safety, and client satisfaction. Our growth has been driven by our reputation for excellence and our ability to adapt to changing industry needs.
                </p>
                <p>
                  Today, REKT Construction stands as a testament to what can be achieved through hard work, integrity, and a relentless focus on quality. We continue to innovate and improve, always looking for ways to better serve our clients and contribute to our communities.
                </p>
              </div>
            </div>
            <div className="bg-gray-100 rounded-lg h-96 flex items-center justify-center text-8xl">
              🏗️
            </div>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="mb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white border-2 border-gray-800 rounded-lg p-8 text-center shadow-industrial">
              <div className="text-6xl mb-6">🎯</div>
              <h3 className="text-2xl font-bold text-orange-500 mb-4 !text-orange-500">Our Mission</h3>
              <p className="text-gray-700 leading-relaxed">
                To deliver exceptional construction services that exceed client expectations while maintaining the highest standards of quality, safety, and integrity in every project we undertake.
              </p>
            </div>
            <div className="bg-white border-2 border-gray-800 rounded-lg p-8 text-center shadow-industrial">
              <div className="text-6xl mb-6">👁️</div>
              <h3 className="text-2xl font-bold text-orange-500 mb-4 !text-orange-500">Our Vision</h3>
              <p className="text-gray-700 leading-relaxed">
                To be the leading construction company in our region, recognized for innovation, sustainability, and excellence in building the infrastructure that shapes our communities.
              </p>
            </div>
          </div>
        </div>

        {/* Company Values */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-orange-500 text-center mb-12 !text-orange-500">Our Core Values</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white border-2 border-gray-800 rounded-lg p-6 text-center shadow-industrial hover:shadow-industrial-lg transition-all duration-300">
                <div className="text-5xl mb-4">{value.icon}</div>
                <h4 className="text-xl font-bold text-orange-500 mb-3 !text-orange-500">{value.title}</h4>
                <p className="text-gray-700 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-orange-500 text-center mb-12 !text-orange-500">Our Achievements</h3>
          <div className="steel-texture rounded-lg p-8 text-white">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {achievements.map((achievement, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl font-bold text-orange-500 mb-2">{achievement.number}</div>
                  <div className="text-white font-semibold !text-white text-sm">{achievement.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-orange-500 text-center mb-12 !text-orange-500">Meet Our Team</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member) => (
              <div key={member.id} className="bg-white border-2 border-gray-800 rounded-lg p-6 text-center shadow-industrial hover:shadow-industrial-lg transition-all duration-300">
                <div className="text-6xl mb-4">{member.image}</div>
                <h4 className="text-xl font-bold text-orange-500 mb-2 !text-orange-500">{member.name}</h4>
                <p className="text-orange-500 font-semibold mb-1">{member.position}</p>
                <p className="text-gray-600 text-sm mb-4">{member.experience} Experience</p>
                <p className="text-gray-700 text-sm leading-relaxed mb-4">{member.bio}</p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {member.specialties.map((specialty, index) => (
                    <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center bg-orange-50 rounded-lg p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-4 !text-gray-900">Ready to Start Your Project?</h3>
          <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
            Let our experienced team bring your construction vision to life. Contact us today for a consultation and discover why REKT Construction is the trusted choice for quality construction.
          </p>
          <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded font-semibold transition-colors">
            GET STARTED TODAY
          </button>
        </div>
      </div>
    </section>
  );
};

export default About;
