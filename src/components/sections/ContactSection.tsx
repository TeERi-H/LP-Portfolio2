'use client';

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock,
  Send,
  CheckCircle,
  MessageSquare,
  Calendar,
  ArrowRight,
  Globe,
  Linkedin,
  Twitter,
  Github
} from 'lucide-react';
import { Button } from '@/components/ui/Button';

const contactMethods = [
  {
    icon: Mail,
    title: 'メールでお問い合わせ',
    description: 'いつでもメッセージをお送りください',
    contact: 'info@lpportfolio.jp',
    action: 'mailto:info@lpportfolio.jp',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    icon: Phone,
    title: 'お電話でのお問い合わせ',
    description: 'チームと直接お話しください',
    contact: '03-1234-5678',
    action: 'tel:0312345678',
    color: 'from-green-500 to-emerald-500'
  },
  {
    icon: Calendar,
    title: 'オンライン打ち合わせ',
    description: '無料相談の予約を承ります',
    contact: '30分間の無料相談',
    action: '#schedule',
    color: 'from-purple-500 to-pink-500'
  }
];

const officeInfo = [
  {
    icon: MapPin,
    title: '本社オフィス',
    details: ['東京都渋谷区渋谷1-1-1', 'ビジネスタワー10F', '〒150-0002']
  },
  {
    icon: Clock,
    title: '営業時間',
    details: ['平日: 9:00 - 18:00', '土曜: 10:00 - 16:00', '日曜・祝日: 休業']
  },
  {
    icon: Globe,
    title: 'グローバル対応',
    details: ['世界中のクライアントにサービス提供', 'リモート協業対応', '複数タイムゾーン対応']
  }
];

const socialLinks = [
  { icon: Linkedin, label: 'LinkedIn', href: '#', color: 'hover:text-blue-600' },
  { icon: Twitter, label: 'Twitter', href: '#', color: 'hover:text-blue-400' },
  { icon: Github, label: 'GitHub', href: '#', color: 'hover:text-gray-900' }
];

const services = [
  'Webデザイン・開発',
  'モバイルアプリ開発',
  'ECサイト構築',
  'SEO・デジタルマーケティング',
  'ブランディング・デザイン',
  'コンサルティング・戦略策定'
];

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    budget: '',
    message: '',
    timeline: ''
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const validateField = (name: string, value: string) => {
    switch (name) {
      case 'name':
        if (!value.trim()) return 'お名前は必須項目です';
        if (value.length < 2) return 'お名前は2文字以上で入力してください';
        return '';
      case 'email':
        if (!value.trim()) return 'メールアドレスは必須項目です';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) return '有効なメールアドレスを入力してください';
        return '';
      case 'message':
        if (!value.trim()) return 'メッセージは必須項目です';
        if (value.length < 10) return 'メッセージは10文字以上で入力してください';
        return '';
      default:
        return '';
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Real-time validation
    const error = validateField(name, value);
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate all fields
    const newErrors: Record<string, string> = {};
    Object.keys(formData).forEach(key => {
      if (key === 'name' || key === 'email' || key === 'message') {
        const error = validateField(key, formData[key as keyof typeof formData]);
        if (error) newErrors[key] = error;
      }
    });
    
    setErrors(newErrors);
    
    if (Object.keys(newErrors).length > 0) {
      // Scroll to first error field
      const firstErrorField = Object.keys(newErrors)[0];
      const element = document.getElementById(firstErrorField);
      element?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      element?.focus();
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 2000);
  };

  if (isSubmitted) {
    return (
      <section id="contact" className="section-padding bg-white">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto"
          >
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              お問い合わせありがとうございます！
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              お送りいただいたお問い合わせを確認いたしました。24時間以内にご返信いたします。
              その間、ぜひ制作実績をご覧いただくか、SNSでフォローしてください。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="outline" onClick={() => setIsSubmitted(false)}>
                別のお問い合わせを送信
              </Button>
              <Button>
                制作実績を見る
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="section-padding bg-white">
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
            お問い合わせ
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            あなたの{' '}
            <span className="text-gradient">
              次のプロジェクト
            </span>
            を始めませんか？
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            あなたのビジョンについて話し合い、素晴らしいものを一緒に創り上げましょう。
            私たちはあなたのアイデアを現実に変えるためにここにいます。
          </p>
        </motion.div>

        {/* Contact Methods */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid md:grid-cols-3 gap-6 mb-16"
        >
          {contactMethods.map((method, index) => {
            const Icon = method.icon;
            return (
              <a
                key={method.title}
                href={method.action}
                className="card-hover bg-gray-50 p-6 rounded-2xl text-center group"
              >
                <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-r ${method.color} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
                
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {method.title}
                </h3>
                
                <p className="text-gray-600 text-sm mb-3">
                  {method.description}
                </p>
                
                <p className="text-primary-600 font-medium">
                  {method.contact}
                </p>
              </a>
            );
          })}
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-gray-50 p-8 rounded-3xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                メッセージをお送りください
              </h3>
              
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                {/* Name and Email */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      お名前 *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 ${
                        errors.name ? 'border-red-300 bg-red-50' : 'border-gray-300'
                      }`}
                      placeholder="山田 太郎"
                    />
                    {errors.name && (
                      <motion.p 
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-red-600 text-sm mt-1"
                      >
                        {errors.name}
                      </motion.p>
                    )}
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      メールアドレス *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 ${
                        errors.email ? 'border-red-300 bg-red-50' : 'border-gray-300'
                      }`}
                      placeholder="yamada@example.com"
                    />
                    {errors.email && (
                      <motion.p 
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-red-600 text-sm mt-1"
                      >
                        {errors.email}
                      </motion.p>
                    )}
                  </div>
                </div>

                {/* Company and Service */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
                      会社名
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                      placeholder="株式会社〇〇"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">
                      ご希望のサービス
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                    >
                      <option value="">サービスを選択してください</option>
                      {services.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Budget and Timeline */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="budget" className="block text-sm font-medium text-gray-700 mb-2">
                      プロジェクト予算
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                    >
                      <option value="">予算を選択してください</option>
                      <option value="<100万円">100万円未満</option>
                      <option value="100-300万円">100万円 - 300万円</option>
                      <option value="300-500万円">300万円 - 500万円</option>
                      <option value="500万円+">500万円以上</option>
                    </select>
                  </div>
                  
                  <div>
                    <label htmlFor="timeline" className="block text-sm font-medium text-gray-700 mb-2">
                      希望スケジュール
                    </label>
                    <select
                      id="timeline"
                      name="timeline"
                      value={formData.timeline}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                    >
                      <option value="">スケジュールを選択してください</option>
                      <option value="至急">至急</option>
                      <option value="1-2ヶ月">1-2ヶ月</option>
                      <option value="3-6ヶ月">3-6ヶ月</option>
                      <option value="6ヶ月+">6ヶ月以上</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    プロジェクト詳細 *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 ${
                      errors.message ? 'border-red-300 bg-red-50' : 'border-gray-300'
                    }`}
                    placeholder="プロジェクトの目標や具体的な要件についてお聞かせください..."
                  />
                  {errors.message && (
                    <motion.p 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-red-600 text-sm mt-1"
                    >
                      {errors.message}
                    </motion.p>
                  )}
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full"
                  size="lg"
                  rightIcon={!isSubmitting ? <Send className="w-5 h-5" /> : undefined}
                >
                  {isSubmitting ? '送信中...' : 'メッセージを送信'}
                </Button>
              </form>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Office Information */}
            <div className="space-y-6">
              {officeInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <div key={info.title} className="flex items-start">
                    <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">
                        {info.title}
                      </h4>
                      {info.details.map((detail, i) => (
                        <p key={i} className="text-gray-600">
                          {detail}
                        </p>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Quick Actions */}
            <div className="bg-gradient-to-r from-primary-600 to-secondary-600 rounded-3xl p-8 text-white">
              <h4 className="text-xl font-bold mb-4">
                直接お話しされますか？
              </h4>
              <p className="text-primary-100 mb-6">
                プロジェクトについて詳しく相談する30分間の無料コンサルテーションを予約できます。
              </p>
              <div className="space-y-3">
                <Button
                  variant="secondary"
                  className="w-full"
                  rightIcon={<Calendar className="w-4 h-4" />}
                >
                  無料相談を予約
                </Button>
                <Button
                  variant="ghost"
                  className="w-full text-white border-white hover:bg-white hover:text-primary-600"
                  leftIcon={<MessageSquare className="w-4 h-4" />}
                >
                  ライブチャットサポート
                </Button>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">
                フォローする
              </h4>
              <div className="flex space-x-4">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      className={`w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-gray-600 transition-all duration-300 hover:scale-110 ${social.color}`}
                    >
                      <Icon className="w-6 h-6" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* FAQ Link */}
            <div className="bg-gray-50 p-6 rounded-2xl">
              <h4 className="font-semibold text-gray-900 mb-2">
                ご質問はありませんか？
              </h4>
              <p className="text-gray-600 text-sm mb-4">
                よくある質問をご確認いただくか、制作実績をご覧ください。
              </p>
              <div className="flex flex-wrap gap-3">
                <Button variant="outline" size="sm">
                  よくある質問
                </Button>
                <Button variant="ghost" size="sm" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  制作実績を見る
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}