'use client';

import { motion } from 'framer-motion';
import { 
  Award, 
  Users, 
  TrendingUp, 
  Heart,
  CheckCircle,
  Star,
  ArrowRight
} from 'lucide-react';
import { Button } from '@/components/ui/Button';

const achievements = [
  {
    icon: Award,
    number: '5+',
    label: 'Years Experience',
    color: 'from-yellow-500 to-orange-500',
  },
  {
    icon: Users,
    number: '10K+',
    label: 'Happy Clients',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: TrendingUp,
    number: '98%',
    label: 'Success Rate',
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: Star,
    number: '4.9/5',
    label: 'Client Rating',
    color: 'from-purple-500 to-pink-500',
  },
];

const values = [
  {
    title: 'Quality First',
    description: 'We never compromise on quality. Every project is crafted with attention to detail and professional standards.',
    icon: CheckCircle,
  },
  {
    title: 'Client-Centric',
    description: 'Your success is our priority. We work closely with you to understand your vision and exceed expectations.',
    icon: Heart,
  },
  {
    title: 'Innovation Driven',
    description: 'We stay ahead of trends and use cutting-edge technology to create modern, future-proof solutions.',
    icon: TrendingUp,
  },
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
      ease: [0.04, 0.62, 0.23, 0.98] as const,
    },
  },
};

export function AboutSection() {
  return (
    <section id="about" className="section-padding bg-white">
      <div className="container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="max-w-4xl mx-auto text-center mb-16"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center px-4 py-2 rounded-full bg-secondary-100 text-secondary-700 text-sm font-medium mb-6">
            Our Story
          </motion.div>
          
          <motion.h2 variants={itemVariants} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Building Digital Experiences That{' '}
            <span className="text-gradient">
              Transform Businesses
            </span>
          </motion.h2>
          
          <motion.p variants={itemVariants} className="text-xl text-gray-600 leading-relaxed">
            Founded with a passion for exceptional design and development, LP Portfolio has grown into a trusted partner 
            for businesses worldwide. We combine creative vision with technical expertise to deliver solutions that 
            not only look stunning but drive real results for our clients.
          </motion.p>
        </motion.div>

        {/* Story Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              From Vision to Reality
            </h3>
            
            <div className="prose prose-lg text-gray-600">
              <p>
                What started as a small team of designers and developers has evolved into a 
                comprehensive digital agency. We've learned that successful projects aren't just 
                about beautiful designs or clean code—they're about understanding our clients' 
                unique challenges and crafting solutions that exceed expectations.
              </p>
              
              <p>
                Our journey has taught us the importance of collaboration, innovation, and 
                never settling for "good enough." Every project is an opportunity to push 
                boundaries and create something truly remarkable.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button variant="outline" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
                制作実績を見る
              </Button>
              <Button variant="ghost" size="lg">
                チーム紹介
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Professional Image Placeholder */}
            <div className="relative bg-gradient-to-br from-primary-100 to-secondary-100 rounded-2xl p-8 h-96 flex items-center justify-center">
              <div className="text-center">
                <div className="w-24 h-24 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white text-2xl font-bold">LP</span>
                </div>
                <p className="text-gray-600 font-medium">Professional Team Photo</p>
                <p className="text-sm text-gray-500 mt-2">Coming Soon</p>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full opacity-20 animate-float"></div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full opacity-20 animate-float" style={{ animationDelay: '1s' }}></div>
          </motion.div>
        </div>

        {/* Achievements */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20"
        >
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            return (
              <motion.div
                key={achievement.label}
                variants={itemVariants}
                className="text-center group"
              >
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r ${achievement.color} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-1">
                  {achievement.number}
                </div>
                <div className="text-sm text-gray-600 font-medium">
                  {achievement.label}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Values */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.div variants={itemVariants} className="text-center mb-12">
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              Our Core Values
            </h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              These principles guide everything we do and ensure we deliver exceptional results for every client.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={value.title}
                  variants={itemVariants}
                  className="card-hover bg-gray-50 p-8 rounded-2xl text-center"
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-r from-primary-500 to-secondary-500 mb-6">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  
                  <h4 className="text-xl font-semibold text-gray-900 mb-4">
                    {value.title}
                  </h4>
                  
                  <p className="text-gray-600 leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
          
          {/* Additional CTA */}
          <motion.div
            variants={itemVariants}
            className="text-center"
          >
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100">
              <h4 className="text-2xl font-bold text-gray-900 mb-4">
                私たちの価値観に共感いただけましたか？
              </h4>
              <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
                同じ価値観を持つパートナーとして、あなたのプロジェクトを成功に導かせてください。
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  rightIcon={<ArrowRight className="w-5 h-5" />}
                >
                  プロジェクトを相談する
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                >
                  サービス詳細を見る
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}