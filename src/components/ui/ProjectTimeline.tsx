'use client';

import { motion } from 'framer-motion';
import { 
  Calendar,
  Clock,
  CheckCircle,
  Circle,
  ArrowRight,
  Star,
  TrendingUp,
  Award,
  Users
} from 'lucide-react';

interface TimelineEvent {
  id: string;
  date: string;
  title: string;
  description: string;
  type: 'milestone' | 'achievement' | 'launch' | 'award';
  status: 'completed' | 'in-progress' | 'upcoming';
  icon?: React.ComponentType<any>;
  details?: string[];
  metrics?: {
    label: string;
    value: string;
  }[];
}

const timelineEvents: TimelineEvent[] = [
  {
    id: '1',
    date: '2022年1月',
    title: 'LP Portfolio 設立',
    description: '次世代のポートフォリオプラットフォームを目指してサービス開始',
    type: 'milestone',
    status: 'completed',
    icon: Star,
    details: [
      '初期チーム5名でスタート',
      'シードラウンド資金調達完了',
      'βテスター50名募集開始'
    ]
  },
  {
    id: '2',
    date: '2022年6月',
    title: '最初の100クライアント達成',
    description: 'クライアント満足度95%を記録し、事業の基盤を確立',
    type: 'achievement',
    status: 'completed',
    icon: Users,
    metrics: [
      { label: 'クライアント数', value: '100+' },
      { label: '満足度', value: '95%' },
      { label: '継続率', value: '87%' }
    ]
  },
  {
    id: '3',
    date: '2022年12月',
    title: 'プレミアムサービス リリース',
    description: 'AI搭載のデザインアシスタントと高度なカスタマイズ機能を提供開始',
    type: 'launch',
    status: 'completed',
    icon: TrendingUp,
    details: [
      'AIデザインアシスタント機能',
      '高度なカスタマイズオプション',
      'プレミアムテンプレート50種追加'
    ]
  },
  {
    id: '4',
    date: '2023年3月',
    title: 'Good Design Award 受賞',
    description: '優れたUI/UXデザインが評価され、業界最高峰の賞を受賞',
    type: 'award',
    status: 'completed',
    icon: Award,
    details: [
      'UI/UXデザイン部門で受賞',
      '審査員満場一致での選出',
      '国際的な認知度向上'
    ]
  },
  {
    id: '5',
    date: '2023年8月',
    title: '500プロジェクト突破',
    description: '累計500件のプロジェクト完了、平均評価4.9/5.0を達成',
    type: 'achievement',
    status: 'completed',
    icon: CheckCircle,
    metrics: [
      { label: 'プロジェクト数', value: '500+' },
      { label: '平均評価', value: '4.9/5.0' },
      { label: 'リピート率', value: '78%' }
    ]
  },
  {
    id: '6',
    date: '2024年2月',
    title: '多言語対応サービス開始',
    description: '8言語対応により、グローバル市場への本格展開を開始',
    type: 'launch',
    status: 'completed',
    icon: TrendingUp,
    details: [
      '8言語での完全対応',
      '24時間グローバルサポート',
      'タイムゾーン対応ワークフロー'
    ]
  },
  {
    id: '7',
    date: '2024年6月',
    title: 'エンタープライズ版 リリース',
    description: '大企業向けの高度なセキュリティとスケーラビリティを提供',
    type: 'launch',
    status: 'in-progress',
    icon: Circle,
    details: [
      'エンタープライズレベルのセキュリティ',
      '大規模チームでの協業機能',
      'カスタムブランディングオプション'
    ]
  },
  {
    id: '8',
    date: '2024年10月',
    title: 'AIポートフォリオ最適化',
    description: '機械学習を活用したポートフォリオ自動最適化機能をリリース予定',
    type: 'launch',
    status: 'upcoming',
    icon: Circle,
    details: [
      'AI駆動のコンテンツ最適化',
      '自動A/Bテスト機能',
      'パフォーマンス予測アルゴリズム'
    ]
  }
];

const getStatusColor = (status: TimelineEvent['status']) => {
  switch (status) {
    case 'completed':
      return 'bg-green-500';
    case 'in-progress':
      return 'bg-blue-500';
    case 'upcoming':
      return 'bg-gray-300';
    default:
      return 'bg-gray-300';
  }
};

const getTypeColor = (type: TimelineEvent['type']) => {
  switch (type) {
    case 'milestone':
      return 'from-purple-500 to-pink-500';
    case 'achievement':
      return 'from-green-500 to-emerald-500';
    case 'launch':
      return 'from-blue-500 to-cyan-500';
    case 'award':
      return 'from-yellow-500 to-orange-500';
    default:
      return 'from-gray-400 to-gray-500';
  }
};

export function ProjectTimeline() {
  return (
    <div className="relative">
      {/* Timeline line */}
      <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-200 via-primary-300 to-gray-200"></div>

      <div className="space-y-12">
        {timelineEvents.map((event, index) => {
          const Icon = event.icon || Circle;
          
          return (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative flex items-start"
            >
              {/* Timeline dot */}
              <div className={`relative z-10 w-16 h-16 rounded-full ${getStatusColor(event.status)} flex items-center justify-center shadow-lg`}>
                <Icon className="w-8 h-8 text-white" />
                {event.status === 'in-progress' && (
                  <div className="absolute inset-0 rounded-full animate-ping bg-blue-400 opacity-75"></div>
                )}
              </div>

              {/* Content */}
              <div className="ml-8 flex-1">
                <motion.div
                  whileHover={{ y: -2 }}
                  className={`bg-white p-6 rounded-2xl shadow-lg border-l-4 border-l-transparent hover:shadow-xl transition-all duration-300 ${
                    event.status === 'completed' ? 'border-l-green-500' : 
                    event.status === 'in-progress' ? 'border-l-blue-500' : 
                    'border-l-gray-300'
                  }`}
                >
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4">
                    <div>
                      <div className="flex items-center mb-2">
                        <Calendar className="w-4 h-4 text-gray-500 mr-2" />
                        <span className="text-sm text-gray-500 font-medium">{event.date}</span>
                        <div className={`ml-3 px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${getTypeColor(event.type)} text-white`}>
                          {event.type === 'milestone' && 'マイルストーン'}
                          {event.type === 'achievement' && '実績'}
                          {event.type === 'launch' && 'リリース'}
                          {event.type === 'award' && '受賞'}
                        </div>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{event.description}</p>
                    </div>
                    
                    <div className={`mt-4 sm:mt-0 px-3 py-1 rounded-full text-sm font-medium ${
                      event.status === 'completed' ? 'bg-green-100 text-green-800' :
                      event.status === 'in-progress' ? 'bg-blue-100 text-blue-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {event.status === 'completed' && '完了'}
                      {event.status === 'in-progress' && '進行中'}
                      {event.status === 'upcoming' && '予定'}
                    </div>
                  </div>

                  {/* Details */}
                  {event.details && (
                    <div className="mb-4">
                      <h4 className="text-sm font-semibold text-gray-800 mb-2">主な内容:</h4>
                      <ul className="space-y-1">
                        {event.details.map((detail, i) => (
                          <li key={i} className="flex items-center text-sm text-gray-600">
                            <CheckCircle className="w-3 h-3 text-green-500 mr-2 flex-shrink-0" />
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Metrics */}
                  {event.metrics && (
                    <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-100">
                      {event.metrics.map((metric, i) => (
                        <div key={i} className="text-center">
                          <div className="text-lg font-bold text-gray-900">{metric.value}</div>
                          <div className="text-xs text-gray-500">{metric.label}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Future indicator */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="relative flex items-center justify-center mt-12"
      >
        <div className="w-16 h-16 rounded-full bg-gradient-to-r from-primary-500 to-secondary-500 flex items-center justify-center shadow-lg">
          <ArrowRight className="w-8 h-8 text-white" />
        </div>
        <div className="ml-8 bg-gradient-to-r from-primary-50 to-secondary-50 p-6 rounded-2xl border border-primary-200">
          <h3 className="text-lg font-bold text-gray-900 mb-2">さらなる革新へ</h3>
          <p className="text-gray-600">
            私たちは常に進化し続け、お客様により良いサービスを提供するために努力しています。
            次の章にご期待ください。
          </p>
        </div>
      </motion.div>
    </div>
  );
}