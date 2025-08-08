'use client';

import { motion } from 'framer-motion';
import { 
  Palette, 
  Zap, 
  Shield, 
  Globe, 
  Smartphone, 
  BarChart, 
  Users, 
  Layers,
  ArrowRight
} from 'lucide-react';
import { Button } from '@/components/ui/Button';

const features = [
  {
    icon: Palette,
    title: 'Professional Templates',
    description: 'Choose from 150+ premium, professionally designed templates that make your work shine.',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Optimized for speed with 99%+ uptime. Your portfolio loads instantly everywhere.',
    color: 'from-yellow-500 to-orange-500',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'Bank-level security with SSL encryption, DDoS protection, and secure payments.',
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: Globe,
    title: 'Global CDN',
    description: 'Worldwide content delivery network ensures your portfolio is fast everywhere.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Smartphone,
    title: 'Mobile Optimized',
    description: 'Perfect responsive design that looks amazing on all devices and screen sizes.',
    color: 'from-indigo-500 to-purple-500',
  },
  {
    icon: BarChart,
    title: 'Advanced Analytics',
    description: 'Track views, engagement, and conversions with detailed analytics dashboard.',
    color: 'from-red-500 to-pink-500',
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    description: 'Work seamlessly with your team using built-in collaboration tools.',
    color: 'from-teal-500 to-green-500',
  },
  {
    icon: Layers,
    title: 'Easy Integration',
    description: 'Connect with your favorite tools: Figma, Adobe CC, Behance, and more.',
    color: 'from-amber-500 to-yellow-500',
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

export function FeaturesSection() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center px-4 py-2 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-6">
            Why Choose LP Portfolio
          </motion.div>
          
          <motion.h2 variants={itemVariants} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Everything You Need to{' '}
            <span className="text-gradient">
              Succeed Online
            </span>
          </motion.h2>
          
          <motion.p variants={itemVariants} className="text-xl text-gray-600 max-w-3xl mx-auto">
            We've built the most comprehensive platform for creative professionals 
            to showcase their work and grow their business.
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                className="group relative bg-white p-6 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                {/* Icon */}
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-r ${feature.color} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {feature.description}
                </p>

                {/* Hover Effect */}
                <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-primary-200 transition-colors duration-300"></div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="text-center"
        >
          <motion.div variants={itemVariants} className="bg-gradient-to-r from-primary-600 to-secondary-600 rounded-3xl p-8 sm:p-12">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              Ready to Transform Your Portfolio?
            </h3>
            <p className="text-primary-100 text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of creative professionals who have already elevated 
              their online presence with LP Portfolio.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                size="xl"
                variant="secondary"
                rightIcon={<ArrowRight className="w-5 h-5" />}
              >
                Start Your Free Trial
              </Button>
              <Button
                size="xl"
                variant="ghost"
                className="text-white border-white hover:bg-white hover:text-primary-600"
              >
                View Live Examples
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}