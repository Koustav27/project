import React from 'react';
import { 
  Activity, 
  Brain, 
  Calendar, 
  Database, 
  Lock, 
  Smartphone,
  Users,
  Zap
} from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    {
      icon: Activity,
      title: 'Real-Time Monitoring',
      description: 'Track vital signs and health metrics in real-time with advanced sensor integration and AI-powered analytics.',
      color: 'text-red-600',
      bgColor: 'bg-red-50'
    },
    {
      icon: Brain,
      title: 'AI-Powered Diagnostics',
      description: 'Leverage machine learning algorithms to assist in accurate diagnosis and treatment recommendations.',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      icon: Calendar,
      title: 'Smart Scheduling',
      description: 'Optimize appointment scheduling with intelligent algorithms that reduce wait times and improve efficiency.',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      icon: Database,
      title: 'Secure Data Management',
      description: 'HIPAA-compliant data storage and management with advanced encryption and access controls.',
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      icon: Smartphone,
      title: 'Mobile-First Design',
      description: 'Access all features seamlessly across devices with our responsive, mobile-optimized platform.',
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50'
    },
    {
      icon: Users,
      title: 'Collaborative Care',
      description: 'Enable seamless communication between healthcare teams, patients, and caregivers.',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
    {
      icon: Lock,
      title: 'Privacy Protection',
      description: 'End-to-end encryption ensures patient data remains secure and private at all times.',
      color: 'text-gray-600',
      bgColor: 'bg-gray-50'
    },
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Optimized performance ensures instant access to critical patient information when you need it most.',
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50'
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Comprehensive Healthcare Solutions
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover how our innovative technology platform transforms healthcare delivery 
            through intelligent automation and seamless integration.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
            >
              <div className={`w-12 h-12 ${feature.bgColor} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200`}>
                <feature.icon className={`h-6 w-6 ${feature.color}`} />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button className="bg-blue-600 text-white px-8 py-4 rounded-full hover:bg-blue-700 transition-colors duration-200 font-semibold">
            Explore All Features
          </button>
        </div>
      </div>
    </section>
  );
};

export default Features;