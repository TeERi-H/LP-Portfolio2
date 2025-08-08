'use client';

import { motion } from 'framer-motion';
import { ProjectTimeline } from '@/components/ui/ProjectTimeline';
import { Button } from '@/components/ui/Button';
import { ArrowRight, Star, TrendingUp, Award } from 'lucide-react';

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

export function StorySection() {
  return (
    <section id="story" className="section-padding bg-gradient-to-br from-gray-50 to-white">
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
            私たちの歩み
          </motion.div>
          
          <motion.h2 variants={itemVariants} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            成長の軌跡と{' '}
            <span className="text-gradient">
              未来への挑戦
            </span>
          </motion.h2>
          
          <motion.p variants={itemVariants} className="text-xl text-gray-600 max-w-3xl mx-auto">
            2022年の設立から現在まで、私たちは常にお客様と共に成長してきました。
            数々のマイルストーンと実績を積み重ねながら、さらなる高みを目指しています。
          </motion.p>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8 mb-16"
        >
          {[
            {
              icon: Star,
              number: '500+',
              label: '成功プロジェクト',
              description: '2年間で完了した高品質なプロジェクト数',
              color: 'from-purple-500 to-pink-500'
            },
            {
              icon: TrendingUp,
              number: '98%',
              label: 'クライアント満足度',
              description: '継続的な改善により達成した満足度',
              color: 'from-blue-500 to-cyan-500'
            },
            {
              icon: Award,
              number: '15+',
              label: '受賞歴',
              description: '業界から認められた実績とサービス品質',
              color: 'from-yellow-500 to-orange-500'
            }
          ].map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                variants={itemVariants}
                className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 text-center card-hover"
              >
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r ${stat.color} mb-6`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-4xl font-bold text-gray-900 mb-2">{stat.number}</div>
                <div className="text-lg font-semibold text-gray-800 mb-3">{stat.label}</div>
                <div className="text-sm text-gray-600">{stat.description}</div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="text-center mb-12">
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              私たちの成長ストーリー
            </h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              主要なマイルストーンと実績をタイムラインでご紹介します
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <ProjectTimeline />
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-primary-600 to-secondary-600 p-8 sm:p-12 rounded-3xl text-white">
            <h3 className="text-2xl sm:text-3xl font-bold mb-4">
              あなたも私たちの成功ストーリーの一部になりませんか？
            </h3>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              これまでの実績と経験を活かして、あなたのプロジェクトを成功に導きます。
              まずは無料相談でお話を聞かせてください。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="secondary"
                size="lg"
                rightIcon={<ArrowRight className="w-5 h-5" />}
                className="bg-white text-primary-600 hover:bg-gray-50"
              >
                無料相談を申し込む
              </Button>
              <Button
                variant="ghost"
                size="lg"
                className="text-white border-white hover:bg-white hover:bg-opacity-10"
              >
                詳細な実績を見る
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}