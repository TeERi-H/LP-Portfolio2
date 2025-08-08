'use client';

import { motion } from 'framer-motion';
import { 
  Palette, 
  Code, 
  Smartphone, 
  Search,
  BarChart,
  Shield,
  Zap,
  Globe,
  ArrowRight,
  CheckCircle
} from 'lucide-react';
import { Button } from '@/components/ui/Button';

const services = [
  {
    icon: Palette,
    title: 'Web Design',
    description: 'Custom website designs that captivate your audience and reflect your brand identity.',
    features: ['UI/UX Design', 'Brand Identity', 'Responsive Design', 'User Research'],
    color: 'from-pink-500 to-rose-500',
    popular: false,
  },
  {
    icon: Code,
    title: 'Web Development',
    description: 'Fast, secure, and scalable websites built with modern technologies and best practices.',
    features: ['React/Next.js', 'Full-Stack Development', 'API Integration', 'Performance Optimization'],
    color: 'from-blue-500 to-cyan-500',
    popular: true,
  },
  {
    icon: Smartphone,
    title: 'Mobile Apps',
    description: 'Native and cross-platform mobile applications that deliver exceptional user experiences.',
    features: ['iOS Development', 'Android Development', 'React Native', 'App Store Optimization'],
    color: 'from-green-500 to-emerald-500',
    popular: false,
  },
  {
    icon: Search,
    title: 'SEO Optimization',
    description: 'Boost your online visibility and drive organic traffic with proven SEO strategies.',
    features: ['Technical SEO', 'Content Strategy', 'Local SEO', 'Analytics & Reporting'],
    color: 'from-orange-500 to-yellow-500',
    popular: false,
  },
  {
    icon: BarChart,
    title: 'Digital Marketing',
    description: 'Comprehensive digital marketing solutions to grow your business and reach your audience.',
    features: ['Social Media Marketing', 'PPC Campaigns', 'Email Marketing', 'Conversion Optimization'],
    color: 'from-purple-500 to-pink-500',
    popular: false,
  },
  {
    icon: Shield,
    title: 'Maintenance & Support',
    description: 'Ongoing website maintenance, security, and support to keep your business running smoothly.',
    features: ['24/7 Monitoring', 'Security Updates', 'Performance Optimization', 'Technical Support'],
    color: 'from-indigo-500 to-blue-500',
    popular: false,
  },
];

const processSteps = [
  {
    number: '01',
    title: 'Discovery',
    description: 'We start by understanding your business, goals, and target audience through detailed consultations.',
    icon: Search,
  },
  {
    number: '02',
    title: 'Strategy',
    description: 'Develop a comprehensive strategy and roadmap tailored to your specific needs and objectives.',
    icon: BarChart,
  },
  {
    number: '03',
    title: 'Design',
    description: 'Create stunning visual designs and prototypes that align with your brand and user expectations.',
    icon: Palette,
  },
  {
    number: '04',
    title: 'Development',
    description: 'Build robust, scalable solutions using cutting-edge technologies and development practices.',
    icon: Code,
  },
  {
    number: '05',
    title: 'Launch',
    description: 'Deploy your project with comprehensive testing, optimization, and performance monitoring.',
    icon: Zap,
  },
  {
    number: '06',
    title: 'Support',
    description: 'Provide ongoing maintenance, updates, and support to ensure continued success.',
    icon: Shield,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.6,
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
};

export function ServicesSection() {
  return (
    <section id="services" className="section-padding bg-gray-50">
      <div className="container">
        {/* Header */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center px-4 py-2 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-6">
            Our Services
          </motion.div>
          
          <motion.h2 variants={itemVariants} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Comprehensive Digital Solutions for{' '}
            <span className="text-gradient">
              Modern Businesses
            </span>
          </motion.h2>
          
          <motion.p variants={itemVariants} className="text-xl text-gray-600 max-w-3xl mx-auto">
            From initial concept to ongoing support, we provide end-to-end digital services 
            that help your business thrive in the digital landscape.
          </motion.p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid lg:grid-cols-3 gap-8 mb-20"
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                variants={itemVariants}
                className={`relative bg-white p-8 rounded-2xl shadow-sm card-hover ${
                  service.popular ? 'ring-2 ring-primary-500' : ''
                }`}
              >
                {service.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-primary-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </div>
                  </div>
                )}

                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r ${service.color} mb-6`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {service.title}
                </h3>

                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>

                <ul className="space-y-3 mb-8">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button
                  variant="outline"
                  className="w-full"
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                >
                  Learn More
                </Button>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Process Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              Our Proven Process
            </h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We follow a systematic approach that ensures quality results and keeps you informed every step of the way.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {processSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.number}
                  variants={itemVariants}
                  className="relative"
                >
                  <div className="bg-white p-6 rounded-2xl shadow-sm card-hover">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center mr-4">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="text-2xl font-bold text-primary-600">
                        {step.number}
                      </div>
                    </div>
                    
                    <h4 className="text-lg font-semibold text-gray-900 mb-3">
                      {step.title}
                    </h4>
                    
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Connection Line (hidden on mobile) */}
                  {index < processSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-px bg-gradient-to-r from-primary-300 to-transparent transform -translate-y-1/2 z-10"></div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mt-16"
        >
          <div className="bg-white p-8 sm:p-12 rounded-3xl shadow-lg">
            <Globe className="w-16 h-16 text-primary-500 mx-auto mb-6" />
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              Ready to Transform Your Digital Presence?
            </h3>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Let's discuss your project and create a solution that drives real results for your business.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                rightIcon={<ArrowRight className="w-5 h-5" />}
              >
                Start Your Project
              </Button>
              <Button
                variant="outline"
                size="lg"
              >
                View Portfolio
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}