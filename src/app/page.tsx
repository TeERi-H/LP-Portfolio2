import { Navigation } from '@/components/sections/Navigation'
import { FeaturesSection } from '@/components/sections/FeaturesSection'
import { PortfolioSection } from '@/components/sections/PortfolioSection'
import { StorySection } from '@/components/sections/StorySection'
import { AboutSection } from '@/components/sections/AboutSection'
import { ServicesSection } from '@/components/sections/ServicesSection'
import { ProcessSection } from '@/components/sections/ProcessSection'
import { TestimonialsSection } from '@/components/sections/TestimonialsSection'
import { ContactSection } from '@/components/sections/ContactSection'
import { Footer } from '@/components/sections/Footer'
import { Button } from '@/components/ui/Button'
import { ArrowRight, Play, Sparkles, Award, Users } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <section id="home" className="relative bg-gradient-to-br from-primary-50 via-white to-secondary-50 pt-20 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float"></div>
          <div className="absolute top-40 right-10 w-80 h-80 bg-secondary-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
          <div className="absolute -bottom-8 left-1/2 w-96 h-96 bg-primary-300 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-float" style={{ animationDelay: '4s' }}></div>
        </div>

        <div className="relative container mx-auto px-4 py-24">
          <div className="text-center max-w-5xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-6 backdrop-blur-sm">
              <Sparkles className="w-4 h-4 mr-2" />
              日本最高品質のポートフォリオ制作
            </div>
            
            {/* Main Headline */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-8 leading-tight">
              あなたの才能を
              <span className="text-gradient block mt-2">
                次のレベルへ
              </span>
            </h1>
            
            {/* Subtitle */}
            <p className="text-xl sm:text-2xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed">
              業界トップクラスのデザイナーと開発者が、あなたの個性と実績を最大限に引き出す
              <strong className="text-gray-800">プロフェッショナルポートフォリオ</strong>を創造します。
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
              <Button 
                size="xl"
                className="text-lg px-10 py-5 shadow-xl hover:shadow-2xl"
                rightIcon={<ArrowRight className="w-5 h-5" />}
              >
                無料相談を申し込む
              </Button>
              <Button 
                variant="outline"
                size="xl"
                className="text-lg px-10 py-5"
                leftIcon={<Play className="w-5 h-5" />}
              >
                制作実績を見る
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center items-center gap-8 mb-16 text-gray-500">
              <div className="flex items-center">
                <Award className="w-5 h-5 mr-2" />
                <span className="text-sm font-medium">クリエイティブ業界認定</span>
              </div>
              <div className="flex items-center">
                <Users className="w-5 h-5 mr-2" />
                <span className="text-sm font-medium">500+ プロジェクト実績</span>
              </div>
              <div className="flex items-center">
                <Sparkles className="w-5 h-5 mr-2" />
                <span className="text-sm font-medium">受賞歴多数</span>
              </div>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-16 border-t border-gray-200">
              <div className="text-center group">
                <div className="text-4xl sm:text-5xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                  500+
                </div>
                <div className="text-sm text-gray-600 font-medium">成功プロジェクト</div>
              </div>
              <div className="text-center group">
                <div className="text-4xl sm:text-5xl font-bold text-gray-900 mb-2 group-hover:text-secondary-600 transition-colors">
                  98%
                </div>
                <div className="text-sm text-gray-600 font-medium">クライアント満足度</div>
              </div>
              <div className="text-center group">
                <div className="text-4xl sm:text-5xl font-bold text-gray-900 mb-2 group-hover:text-green-600 transition-colors">
                  7日
                </div>
                <div className="text-sm text-gray-600 font-medium">平均制作期間</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="bg-white py-16 border-b border-gray-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-sm text-gray-500 font-medium mb-6">信頼いただいている企業様</p>
          </div>
          
          {/* Client Logos */}
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60 hover:opacity-80 transition-opacity mb-16">
            {[
              { name: 'Tech Startup A', logo: 'TS' },
              { name: 'Creative Agency B', logo: 'CA' },
              { name: 'E-commerce C', logo: 'EC' },
              { name: 'Media Company D', logo: 'MD' },
              { name: 'Finance Corp E', logo: 'FC' },
              { name: 'Healthcare F', logo: 'HC' }
            ].map((client, index) => (
              <div key={index} className="flex items-center justify-center w-20 h-12 bg-gray-100 rounded-lg group hover:bg-primary-50 transition-colors">
                <span className="text-sm font-bold text-gray-400 group-hover:text-primary-600">{client.logo}</span>
              </div>
            ))}
          </div>

          {/* Achievement Badges */}
          <div className="flex flex-wrap justify-center items-center gap-6">
            <div className="flex items-center bg-gradient-to-r from-yellow-50 to-orange-50 px-4 py-2 rounded-full">
              <Award className="w-4 h-4 text-yellow-600 mr-2" />
              <span className="text-sm font-medium text-gray-700">Good Design Award 2024</span>
            </div>
            <div className="flex items-center bg-gradient-to-r from-blue-50 to-cyan-50 px-4 py-2 rounded-full">
              <Sparkles className="w-4 h-4 text-blue-600 mr-2" />
              <span className="text-sm font-medium text-gray-700">CSS Design Awards</span>
            </div>
            <div className="flex items-center bg-gradient-to-r from-green-50 to-emerald-50 px-4 py-2 rounded-full">
              <Users className="w-4 h-4 text-green-600 mr-2" />
              <span className="text-sm font-medium text-gray-700">Top Agency Japan</span>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <PortfolioSection />

      {/* Features Section */}
      <FeaturesSection />

      {/* About Section */}
      <AboutSection />

      {/* Story Section */}
      <StorySection />

      {/* Services Section */}
      <ServicesSection />

      {/* Process Section */}
      <ProcessSection />

      {/* Testimonials Section */}
      <TestimonialsSection />

      {/* Contact Section */}
      <ContactSection />

      {/* Footer */}
      <Footer />
    </div>
  )
}