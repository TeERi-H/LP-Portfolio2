'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Star, 
  ChevronLeft, 
  ChevronRight,
  Quote,
  Award,
  TrendingUp,
  Heart
} from 'lucide-react';
import { Button } from '@/components/ui/Button';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'CEO & Founder',
    company: 'TechFlow Solutions',
    image: '/api/placeholder/80/80',
    rating: 5,
    text: "LP Portfolio transformed our online presence completely. The team's attention to detail and creative vision exceeded our expectations. Our website traffic increased by 300% within the first month!",
    project: 'E-commerce Platform',
    result: '+300% Traffic Increase'
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Creative Director',
    company: 'Design Studio Pro',
    image: '/api/placeholder/80/80',
    rating: 5,
    text: "Working with LP Portfolio was an absolute pleasure. They understood our brand perfectly and delivered a website that truly represents our creative vision. The collaborative process was seamless.",
    project: 'Portfolio Website',
    result: '50+ New Clients'
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    role: 'Marketing Manager',
    company: 'GreenTech Innovations',
    image: '/api/placeholder/80/80',
    rating: 5,
    text: "The mobile app they developed for us has revolutionized how our customers interact with our services. User engagement is up 250% and we've seen a significant boost in customer satisfaction.",
    project: 'Mobile App Development',
    result: '+250% User Engagement'
  },
  {
    id: 4,
    name: 'David Park',
    role: 'Founder',
    company: 'Local Bistro Chain',
    image: '/api/placeholder/80/80',
    rating: 5,
    text: "LP Portfolio's SEO expertise helped us dominate local search results. We went from page 3 to the top 3 positions for all our target keywords. Our online orders increased by 180%.",
    project: 'SEO Optimization',
    result: '+180% Online Orders'
  },
  {
    id: 5,
    name: 'Jennifer Liu',
    role: 'Product Manager',
    company: 'FinTech Startup',
    image: '/api/placeholder/80/80',
    rating: 5,
    text: "Their development team is exceptional. They built our complex fintech platform with precision and delivered it ahead of schedule. The code quality and performance are outstanding.",
    project: 'FinTech Platform',
    result: 'Launched 2 Weeks Early'
  },
  {
    id: 6,
    name: 'Robert Thompson',
    role: 'Operations Director',
    company: 'Healthcare Solutions',
    image: '/api/placeholder/80/80',
    rating: 5,
    text: "The ongoing support and maintenance service is fantastic. They proactively monitor our systems and resolve issues before they impact our users. True peace of mind.",
    project: 'Enterprise Solution',
    result: '99.9% Uptime'
  }
];

const stats = [
  {
    icon: Award,
    number: '98%',
    label: 'Client Satisfaction',
    color: 'from-yellow-500 to-orange-500'
  },
  {
    icon: TrendingUp,
    number: '250%',
    label: 'Average ROI Increase',
    color: 'from-green-500 to-emerald-500'
  },
  {
    icon: Heart,
    number: '500+',
    label: 'Projects Completed',
    color: 'from-pink-500 to-rose-500'
  }
];

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-advance testimonials
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToTestimonial = (index: number) => {
    setCurrentIndex(index);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section id="testimonials" className="section-padding bg-gray-50">
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-6">
            Client Success Stories
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            What Our Clients Say About{' '}
            <span className="text-gradient">
              Working With Us
            </span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our clients have to say about 
            the results we've delivered for their businesses.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid md:grid-cols-3 gap-8 mb-16"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="text-center">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r ${stat.color} mb-4`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-1">
                  {stat.number}
                </div>
                <div className="text-sm text-gray-600 font-medium">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </motion.div>

        {/* Main Testimonial Carousel */}
        <div className="relative">
          <div 
            className="bg-white rounded-3xl shadow-xl p-8 sm:p-12 mb-8"
            onMouseEnter={() => setIsAutoPlaying(false)}
            onMouseLeave={() => setIsAutoPlaying(true)}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
                className="text-center max-w-4xl mx-auto"
              >
                {/* Quote Icon */}
                <Quote className="w-12 h-12 text-primary-500 mx-auto mb-6" />
                
                {/* Rating */}
                <div className="flex justify-center mb-6">
                  {[...Array(currentTestimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 text-yellow-400 fill-current" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <blockquote className="text-xl sm:text-2xl text-gray-700 leading-relaxed mb-8 font-medium">
                  "{currentTestimonial.text}"
                </blockquote>

                {/* Client Info */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                  <div className="flex items-center gap-4">
                    {/* Profile Image Placeholder */}
                    <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-lg">
                        {currentTestimonial.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    
                    <div className="text-left">
                      <div className="font-semibold text-gray-900 text-lg">
                        {currentTestimonial.name}
                      </div>
                      <div className="text-gray-600">
                        {currentTestimonial.role}
                      </div>
                      <div className="text-primary-600 font-medium">
                        {currentTestimonial.company}
                      </div>
                    </div>
                  </div>

                  {/* Project Result */}
                  <div className="hidden sm:block w-px h-16 bg-gray-200"></div>
                  <div className="text-center sm:text-left">
                    <div className="text-sm text-gray-500 mb-1">
                      Project: {currentTestimonial.project}
                    </div>
                    <div className="font-semibold text-green-600">
                      Result: {currentTestimonial.result}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-center gap-4">
            {/* Previous Button */}
            <button
              onClick={prevTestimonial}
              className="p-3 rounded-full bg-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
            >
              <ChevronLeft className="w-6 h-6 text-gray-600" />
            </button>

            {/* Dots Navigation */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? 'bg-primary-500 scale-125'
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>

            {/* Next Button */}
            <button
              onClick={nextTestimonial}
              className="p-3 rounded-full bg-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
            >
              <ChevronRight className="w-6 h-6 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Testimonials Grid Preview */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid md:grid-cols-3 gap-6 mt-16"
        >
          {testimonials.slice(0, 3).map((testimonial, index) => (
            <div
              key={testimonial.id}
              className={`bg-white p-6 rounded-2xl shadow-sm cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${
                testimonials.indexOf(testimonial) === currentIndex ? 'ring-2 ring-primary-500' : ''
              }`}
              onClick={() => goToTestimonial(testimonials.indexOf(testimonial))}
            >
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex items-center justify-center mr-3">
                  <span className="text-white font-bold text-sm">
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900 text-sm">
                    {testimonial.name}
                  </div>
                  <div className="text-xs text-gray-600">
                    {testimonial.company}
                  </div>
                </div>
              </div>
              
              <div className="flex mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                ))}
              </div>
              
              <p className="text-sm text-gray-600 line-clamp-3">
                {testimonial.text}
              </p>
            </div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mt-16"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Ready to Join Our Success Stories?
          </h3>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Let's create something amazing together and add your success story to our collection.
          </p>
          <Button size="lg" className="text-lg">
            Start Your Project Today
          </Button>
        </motion.div>
      </div>
    </section>
  );
}