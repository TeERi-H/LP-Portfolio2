'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Eye, 
  ArrowRight, 
  ExternalLink,
  Calendar,
  Tag
} from 'lucide-react';
import { ProjectFilter } from '@/components/ui/ProjectFilter';
import { ProjectModal } from '@/components/ui/ProjectModal';
import { Button } from '@/components/ui/Button';
import { projects, getProjectsByCategory, Project } from '@/lib/projects';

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
      ease: [0.04, 0.62, 0.23, 0.98] as const,
    },
  },
};

interface ProjectCardProps {
  project: Project;
  viewMode: 'grid' | 'list';
  onClick: (project: Project) => void;
}

function ProjectCard({ project, viewMode, onClick }: ProjectCardProps) {
  if (viewMode === 'list') {
    return (
      <motion.div
        layout
        variants={itemVariants}
        className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 cursor-pointer group"
        onClick={() => onClick(project)}
        whileHover={{ y: -2 }}
      >
        <div className="flex flex-col md:flex-row gap-6">
          <div className="md:w-1/3">
            <div className="aspect-video bg-gradient-to-br from-primary-100 to-secondary-100 rounded-xl overflow-hidden">
              <div className="w-full h-full flex items-center justify-center">
                <span className="text-gray-400 text-sm">プロジェクト画像</span>
              </div>
            </div>
          </div>
          
          <div className="md:w-2/3 space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xl font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                  {project.title}
                </h3>
                {project.featured && (
                  <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs font-medium rounded-full">
                    注目
                  </span>
                )}
              </div>
              <p className="text-gray-600 leading-relaxed">{project.description}</p>
            </div>
            
            <div className="flex items-center gap-4 text-sm text-gray-500">
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-1" />
                {project.year}
              </div>
              <div className="flex items-center">
                <Tag className="w-4 h-4 mr-1" />
                {project.category}
              </div>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {project.technologies.slice(0, 4).map((tech) => (
                <span key={tech} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md">
                  {tech}
                </span>
              ))}
              {project.technologies.length > 4 && (
                <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md">
                  +{project.technologies.length - 4}
                </span>
              )}
            </div>
            
            <div className="flex items-center text-primary-600 text-sm font-medium">
              詳細を見る
              <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      layout
      variants={itemVariants}
      className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer group"
      onClick={() => onClick(project)}
      whileHover={{ y: -5 }}
    >
      <div className="aspect-video bg-gradient-to-br from-primary-100 to-secondary-100 relative overflow-hidden">
        <div className="w-full h-full flex items-center justify-center">
          <span className="text-gray-400 text-sm">プロジェクト画像</span>
        </div>
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 flex items-center justify-center">
          <div className="transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
            <div className="bg-white rounded-full p-3 shadow-lg">
              <Eye className="w-5 h-5 text-primary-600" />
            </div>
          </div>
        </div>
        
        {project.featured && (
          <div className="absolute top-4 right-4">
            <span className="bg-yellow-500 text-white px-2 py-1 text-xs font-medium rounded-full">
              注目
            </span>
          </div>
        )}
      </div>
      
      <div className="p-6">
        <div className="mb-3">
          <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
            {project.title}
          </h3>
          <p className="text-gray-600 text-sm leading-relaxed line-clamp-2">
            {project.description}
          </p>
        </div>
        
        <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
          <span>{project.client}</span>
          <span>{project.year}</span>
        </div>
        
        <div className="flex flex-wrap gap-1 mb-4">
          {project.technologies.slice(0, 3).map((tech) => (
            <span key={tech} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md">
              {tech}
            </span>
          ))}
          {project.technologies.length > 3 && (
            <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md">
              +{project.technologies.length - 3}
            </span>
          )}
        </div>
        
        <div className="flex items-center text-primary-600 text-sm font-medium">
          詳細を見る
          <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </motion.div>
  );
}

export function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [displayCount, setDisplayCount] = useState(6);

  const filteredProjects = getProjectsByCategory(activeCategory);
  const displayedProjects = filteredProjects.slice(0, displayCount);

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleLoadMore = () => {
    setDisplayCount(prev => Math.min(prev + 3, filteredProjects.length));
  };

  const handleShowAll = () => {
    setDisplayCount(filteredProjects.length);
  };

  return (
    <>
      <section id="portfolio" className="section-padding bg-gray-50">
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
              実績紹介
            </motion.div>
            
            <motion.h2 variants={itemVariants} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              選び抜かれた{' '}
              <span className="text-gradient">
                制作実績
              </span>
            </motion.h2>
            
            <motion.p variants={itemVariants} className="text-xl text-gray-600 max-w-3xl mx-auto">
              私たちが手がけた数々のプロジェクトをご紹介します。
              各プロジェクトには独自の課題と解決策、そして素晴らしい成果が詰まっています。
            </motion.p>
          </motion.div>

          {/* Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <ProjectFilter
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
              viewMode={viewMode}
              onViewModeChange={setViewMode}
            />
          </motion.div>

          {/* Projects Grid/List */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            key={`${activeCategory}-${viewMode}`}
            className={
              viewMode === 'grid'
                ? 'grid md:grid-cols-2 lg:grid-cols-3 gap-8'
                : 'space-y-6'
            }
          >
            <AnimatePresence>
              {displayedProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  viewMode={viewMode}
                  onClick={handleProjectClick}
                />
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Load More / Show All */}
          {displayCount < filteredProjects.length && (
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mt-12"
            >
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  variant="outline"
                  size="lg"
                  onClick={handleLoadMore}
                  rightIcon={<ArrowRight className="w-5 h-5" />}
                >
                  さらに表示 ({Math.min(3, filteredProjects.length - displayCount)}件)
                </Button>
                {filteredProjects.length - displayCount > 3 && (
                  <Button
                    variant="ghost"
                    size="lg"
                    onClick={handleShowAll}
                  >
                    全て表示 ({filteredProjects.length}件)
                  </Button>
                )}
              </div>
            </motion.div>
          )}

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mt-20"
          >
            <div className="bg-gradient-to-r from-primary-500 to-secondary-500 p-8 sm:p-12 rounded-3xl text-white">
              <h3 className="text-2xl sm:text-3xl font-bold mb-4">
                あなたのプロジェクトを始めませんか？
              </h3>
              <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
                これらの実績があなたのビジネスにも同様の成果をもたらします。
                まずは無料相談からスタートしましょう。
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
                  leftIcon={<ExternalLink className="w-5 h-5" />}
                >
                  サービス詳細を見る
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Project Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}