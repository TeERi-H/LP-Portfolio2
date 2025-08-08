'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  ExternalLink, 
  Github, 
  Calendar, 
  Clock, 
  Users, 
  TrendingUp,
  CheckCircle,
  Quote
} from 'lucide-react';
import { Project } from '@/lib/projects';
import { Button } from './Button';

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex justify-between items-center z-10">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{project.title}</h2>
                <p className="text-gray-600 mt-1">{project.client} • {project.year}</p>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6">
              {/* Image Gallery */}
              <div className="mb-8">
                <div className="relative aspect-video bg-gray-100 rounded-xl overflow-hidden mb-4">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-gray-400 text-sm">プロジェクト画像</span>
                  </div>
                </div>
                
                {project.gallery && project.gallery.length > 1 && (
                  <div className="flex gap-2 overflow-x-auto">
                    {project.gallery.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => setActiveImageIndex(index)}
                        className={`flex-shrink-0 w-20 h-12 bg-gray-100 rounded-lg overflow-hidden border-2 ${
                          activeImageIndex === index ? 'border-primary-500' : 'border-transparent'
                        }`}
                      >
                        <div className="w-full h-full flex items-center justify-center">
                          <span className="text-xs text-gray-400">{index + 1}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="grid lg:grid-cols-3 gap-8">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-8">
                  {/* Description */}
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">プロジェクト概要</h3>
                    <p className="text-gray-700 leading-relaxed">{project.longDescription}</p>
                  </div>

                  {/* Challenges & Solutions */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-3">課題</h4>
                      <ul className="space-y-2">
                        {project.challenges.map((challenge, index) => (
                          <li key={index} className="flex items-start text-sm text-gray-600">
                            <div className="w-1.5 h-1.5 bg-red-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            {challenge}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-3">解決策</h4>
                      <ul className="space-y-2">
                        {project.solutions.map((solution, index) => (
                          <li key={index} className="flex items-start text-sm text-gray-600">
                            <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                            {solution}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Results */}
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">プロジェクト成果</h3>
                    <div className="grid md:grid-cols-3 gap-4">
                      {project.results.map((result, index) => (
                        <motion.div
                          key={index}
                          className="bg-gradient-to-br from-primary-50 to-secondary-50 p-4 rounded-xl text-center"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                        >
                          <TrendingUp className="w-6 h-6 text-primary-600 mx-auto mb-2" />
                          <div className="text-2xl font-bold text-gray-900 mb-1">{result.value}</div>
                          <div className="text-sm font-medium text-gray-700 mb-1">{result.metric}</div>
                          <div className="text-xs text-gray-500">{result.description}</div>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Testimonial */}
                  {project.testimonial && (
                    <div className="bg-gray-50 p-6 rounded-xl">
                      <Quote className="w-8 h-8 text-primary-500 mb-4" />
                      <blockquote className="text-gray-700 italic mb-4 text-lg leading-relaxed">
                        "{project.testimonial.text}"
                      </blockquote>
                      <div className="flex items-center">
                        <div className="w-12 h-12 bg-gray-200 rounded-full mr-4 flex items-center justify-center">
                          <span className="text-sm font-medium text-gray-600">
                            {project.testimonial.author.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900">{project.testimonial.author}</div>
                          <div className="text-sm text-gray-600">
                            {project.testimonial.position} • {project.testimonial.company}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                  {/* Project Details */}
                  <div className="bg-gray-50 p-6 rounded-xl">
                    <h4 className="font-semibold text-gray-900 mb-4">プロジェクト詳細</h4>
                    <div className="space-y-4 text-sm">
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 text-gray-500 mr-3" />
                        <span className="text-gray-600">年度: {project.year}</span>
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 text-gray-500 mr-3" />
                        <span className="text-gray-600">期間: {project.duration}</span>
                      </div>
                      <div className="flex items-center">
                        <Users className="w-4 h-4 text-gray-500 mr-3" />
                        <span className="text-gray-600">チーム: {project.team.join(', ')}</span>
                      </div>
                    </div>
                  </div>

                  {/* Technologies */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">使用技術</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-white border border-gray-200 text-sm text-gray-700 rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Features */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">主な機能</h4>
                    <ul className="space-y-2">
                      {project.features.map((feature, index) => (
                        <li key={index} className="flex items-center text-sm text-gray-600">
                          <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Links */}
                  <div className="space-y-3">
                    {project.url && (
                      <Button
                        variant="primary"
                        className="w-full"
                        rightIcon={<ExternalLink className="w-4 h-4" />}
                        onClick={() => window.open(project.url, '_blank')}
                      >
                        サイトを見る
                      </Button>
                    )}
                    {project.github && (
                      <Button
                        variant="outline"
                        className="w-full"
                        rightIcon={<Github className="w-4 h-4" />}
                        onClick={() => window.open(project.github, '_blank')}
                      >
                        GitHub
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}