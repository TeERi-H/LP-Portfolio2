'use client';

import { motion } from 'framer-motion';
import { 
  MessageSquare,
  Target,
  Palette,
  Code,
  Rocket,
  HeadphonesIcon,
  CheckCircle,
  Clock,
  Users,
  Zap
} from 'lucide-react';
import { Button } from '@/components/ui/Button';

const methodology = [
  {
    phase: 'Discovery & Planning',
    duration: '1-2 weeks',
    icon: MessageSquare,
    color: 'from-blue-500 to-cyan-500',
    steps: [
      'Initial consultation and requirements gathering',
      'Market research and competitive analysis',
      'User persona development and journey mapping',
      'Technical architecture planning',
      'Project timeline and milestone definition'
    ],
    deliverables: ['Project Brief', 'User Research Report', 'Technical Specifications', 'Project Timeline']
  },
  {
    phase: 'Strategy & Design',
    duration: '2-3 weeks',
    icon: Target,
    color: 'from-purple-500 to-pink-500',
    steps: [
      'Information architecture and sitemap creation',
      'Wireframing and user flow design',
      'Visual design and brand integration',
      'Interactive prototype development',
      'Design system and style guide creation'
    ],
    deliverables: ['Wireframes', 'Visual Designs', 'Interactive Prototype', 'Design System']
  },
  {
    phase: 'Development',
    duration: '3-6 weeks',
    icon: Code,
    color: 'from-green-500 to-emerald-500',
    steps: [
      'Frontend development with modern frameworks',
      'Backend API development and integration',
      'Database design and optimization',
      'Third-party service integrations',
      'Performance optimization and testing'
    ],
    deliverables: ['Functional Website/App', 'Admin Panel', 'API Documentation', 'Testing Reports']
  },
  {
    phase: 'Testing & Launch',
    duration: '1-2 weeks',
    icon: Rocket,
    color: 'from-orange-500 to-red-500',
    steps: [
      'Comprehensive quality assurance testing',
      'Cross-browser and device compatibility',
      'Performance and security optimization',
      'Deployment and server configuration',
      'Launch strategy execution'
    ],
    deliverables: ['Live Website/App', 'Performance Report', 'Security Audit', 'Launch Checklist']
  },
  {
    phase: 'Support & Growth',
    duration: 'Ongoing',
    icon: HeadphonesIcon,
    color: 'from-indigo-500 to-purple-500',
    steps: [
      'Ongoing maintenance and updates',
      'Performance monitoring and optimization',
      'Security patches and backups',
      'Feature enhancements and scaling',
      'Analytics reporting and insights'
    ],
    deliverables: ['Monthly Reports', 'Update Logs', 'Performance Analytics', 'Growth Recommendations']
  }
];

const principles = [
  {
    icon: Users,
    title: 'Collaborative Approach',
    description: 'We work closely with you throughout the entire process, ensuring your vision is realized.'
  },
  {
    icon: Zap,
    title: 'Agile Methodology',
    description: 'Flexible development process that adapts to changes and delivers results quickly.'
  },
  {
    icon: CheckCircle,
    title: 'Quality Assurance',
    description: 'Rigorous testing and quality checks at every stage ensure flawless final products.'
  },
  {
    icon: Clock,
    title: 'Timely Delivery',
    description: 'Clear milestones and project management keep us on track for on-time delivery.'
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.6,
      staggerChildren: 0.2,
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

export function ProcessSection() {
  return (
    <section id="process" className="section-padding bg-white">
      <div className="container">
        {/* Header */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center px-4 py-2 rounded-full bg-secondary-100 text-secondary-700 text-sm font-medium mb-6">
            Our Process
          </motion.div>
          
          <motion.h2 variants={itemVariants} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            From Concept to Launch:{' '}
            <span className="text-gradient">
              Our Proven Methodology
            </span>
          </motion.h2>
          
          <motion.p variants={itemVariants} className="text-xl text-gray-600 max-w-3xl mx-auto">
            We follow a structured, transparent process that ensures every project is delivered on time, 
            within budget, and exceeds your expectations.
          </motion.p>
        </motion.div>

        {/* Methodology Timeline */}
        <div className="relative mb-20">
          {/* Timeline Line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary-200 via-secondary-200 to-primary-200 transform -translate-x-1/2"></div>

          <div className="space-y-12">
            {methodology.map((phase, index) => {
              const Icon = phase.icon;
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={phase.phase}
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  className={`lg:grid lg:grid-cols-2 lg:gap-8 items-center ${
                    isEven ? '' : 'lg:grid-flow-col-dense'
                  }`}
                >
                  {/* Content */}
                  <div className={`${isEven ? 'lg:text-right' : ''} mb-8 lg:mb-0`}>
                    <div className="bg-gray-50 p-8 rounded-2xl shadow-sm card-hover">
                      <div className={`flex items-center mb-4 ${isEven ? 'lg:justify-end' : ''}`}>
                        <div className={`w-12 h-12 bg-gradient-to-r ${phase.color} rounded-xl flex items-center justify-center ${isEven ? 'lg:ml-4 lg:order-2' : 'mr-4'}`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-gray-900">
                            {phase.phase}
                          </h3>
                          <p className="text-sm text-gray-500">
                            {phase.duration}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-2">Process Steps:</h4>
                          <ul className="space-y-2">
                            {phase.steps.map((step, stepIndex) => (
                              <li key={stepIndex} className="flex items-start text-sm text-gray-600">
                                <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                                {step}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h4 className="font-semibold text-gray-900 mb-2">Deliverables:</h4>
                          <div className="flex flex-wrap gap-2">
                            {phase.deliverables.map((deliverable) => (
                              <span 
                                key={deliverable}
                                className="px-3 py-1 bg-white text-xs font-medium text-gray-700 rounded-full border border-gray-200"
                              >
                                {deliverable}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Timeline Node */}
                  <div className="hidden lg:flex lg:justify-center">
                    <div className="w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center border-4 border-primary-100">
                      <span className="text-xl font-bold text-primary-600">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                  </div>

                  {/* Mobile timeline indicator */}
                  <div className="lg:hidden flex items-center mb-4">
                    <div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex items-center justify-center mr-4">
                      <span className="text-white text-sm font-bold">
                        {index + 1}
                      </span>
                    </div>
                    <div className="flex-1 h-px bg-gray-200"></div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Principles */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="mb-16"
        >
          <motion.div variants={itemVariants} className="text-center mb-12">
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              Our Core Principles
            </h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              These principles guide our work and ensure we deliver exceptional results every time.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {principles.map((principle, index) => {
              const Icon = principle.icon;
              return (
                <motion.div
                  key={principle.title}
                  variants={itemVariants}
                  className="text-center p-6 bg-gray-50 rounded-2xl card-hover"
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl mb-4">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  
                  <h4 className="font-semibold text-gray-900 mb-2">
                    {principle.title}
                  </h4>
                  
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {principle.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-primary-600 to-secondary-600 rounded-3xl p-8 sm:p-12 text-white">
            <h3 className="text-2xl sm:text-3xl font-bold mb-4">
              Ready to Start Your Project?
            </h3>
            <p className="text-lg text-primary-100 mb-8 max-w-2xl mx-auto">
              Let's schedule a consultation to discuss your project and create a customized plan that fits your needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="secondary"
                size="lg"
              >
                Schedule Consultation
              </Button>
              <Button
                variant="ghost"
                size="lg"
                className="text-white border-white hover:bg-white hover:text-primary-600"
              >
                Download Process Guide
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}