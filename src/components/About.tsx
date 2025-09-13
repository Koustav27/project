import React from 'react';
import { CheckCircle, Globe, Award, Users } from 'lucide-react';

const About: React.FC = () => {
  const stats = [
    { icon: Users, value: '10M+', label: 'Active Users' },
    { icon: Globe, value: '50+', label: 'Countries Served' },
    { icon: Award, value: '25+', label: 'Industry Awards' },
    { icon: CheckCircle, value: '99.9%', label: 'Uptime Guarantee' }
  ];

  const achievements = [
    'HIPAA and SOC 2 Type II compliant',
    'FDA-cleared medical device integration',
    'ISO 27001 certified security standards',
    '24/7 clinical support and monitoring',
    'Multi-language support for global reach',
    'Advanced AI and machine learning capabilities'
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Leading the Future of
                <span className="text-blue-600 block">Digital Healthcare</span>
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                For over a decade, we've been at the forefront of healthcare innovation, 
                developing cutting-edge solutions that bridge the gap between technology 
                and compassionate care.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Our Achievements</h3>
              <div className="grid gap-3">
                {achievements.map((achievement, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                    <span className="text-gray-700">{achievement}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6">
              <button className="bg-blue-600 text-white px-8 py-4 rounded-full hover:bg-blue-700 transition-colors duration-200 font-semibold">
                Learn More About Us
              </button>
            </div>
          </div>

          <div className="space-y-8">
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="bg-white rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <div className="flex justify-center mb-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <stat.icon className="h-6 w-6 text-blue-600" />
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-gray-900 mb-2">{stat.value}</div>
                  <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg">
              <blockquote className="text-lg text-gray-700 italic leading-relaxed">
                "HealthTech Pro has transformed how we deliver patient care. The platform's 
                intuitive design and powerful features have improved our efficiency by 40% 
                while enhancing patient satisfaction."
              </blockquote>
              <div className="mt-6 flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold text-lg">DR</span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Dr. Sarah Rodriguez</div>
                  <div className="text-sm text-gray-600">Chief Medical Officer, Metro Health</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;