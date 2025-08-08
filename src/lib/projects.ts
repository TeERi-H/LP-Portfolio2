export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  image: string;
  gallery: string[];
  technologies: string[];
  client: string;
  year: string;
  duration: string;
  team: string[];
  results: {
    metric: string;
    value: string;
    description: string;
  }[];
  testimonial?: {
    text: string;
    author: string;
    position: string;
    company: string;
    avatar: string;
  };
  challenges: string[];
  solutions: string[];
  features: string[];
  url?: string;
  github?: string;
  featured: boolean;
  status: 'completed' | 'in-progress' | 'upcoming';
}

export const projectCategories = [
  { id: 'all', name: '全て', count: 12 },
  { id: 'web-design', name: 'Webデザイン', count: 5 },
  { id: 'web-development', name: 'Web開発', count: 4 },
  { id: 'mobile-app', name: 'モバイルアプリ', count: 2 },
  { id: 'e-commerce', name: 'ECサイト', count: 1 },
];

export const projects: Project[] = [
  {
    id: 'luxury-hotel-website',
    title: '高級ホテルのプレミアムWebサイト',
    category: 'web-design',
    description: '5つ星ホテルの上質なブランドイメージを表現するラグジュアリーなWebサイトデザイン',
    longDescription: '歴史ある5つ星ホテルのブランドリニューアルに伴い、その格調高い雰囲気と最高のホスピタリティを表現するWebサイトを制作。訪問者に特別な体験を予感させる洗練されたデザインと、直感的な予約システムを実装しました。',
    image: '/projects/hotel-hero.jpg',
    gallery: ['/projects/hotel-1.jpg', '/projects/hotel-2.jpg', '/projects/hotel-3.jpg'],
    technologies: ['Next.js', 'TypeScript', 'Framer Motion', 'Tailwind CSS', 'Sanity CMS'],
    client: 'グランドホテル東京',
    year: '2024',
    duration: '3ヶ月',
    team: ['UIデザイナー', 'フロントエンド開発', 'バックエンド開発'],
    results: [
      { metric: '予約率向上', value: '187%', description: 'サイトリニューアル後3ヶ月間の平均' },
      { metric: 'ページビュー', value: '340%', description: '前年同期比の増加率' },
      { metric: '平均滞在時間', value: '4.2分', description: '業界平均の2.3倍' },
    ],
    testimonial: {
      text: 'LP Portfolioチームの提案力と技術力には本当に驚かされました。私たちのブランドの本質を理解し、それを美しく表現してくれました。',
      author: '田中 雅子',
      position: 'マーケティングディレクター',
      company: 'グランドホテル東京',
      avatar: '/testimonials/tanaka.jpg'
    },
    challenges: [
      '伝統と革新のバランスを表現する必要性',
      '多言語対応と文化的配慮',
      '高品質な画像の最適化'
    ],
    solutions: [
      'ブランドヒアリングを重ねた上での独自デザインシステム構築',
      'Next.js i18nを活用した効率的な多言語サイト',
      'WebPとAVIFを併用した次世代画像フォーマットの実装'
    ],
    features: [
      'レスポンシブデザイン',
      '予約システム連携',
      '多言語対応（日英中韓）',
      'CMS管理画面'
    ],
    url: 'https://grandhotel-tokyo.jp',
    featured: true,
    status: 'completed'
  },
  {
    id: 'fintech-app',
    title: '次世代金融アプリケーション',
    category: 'mobile-app',
    description: 'セキュリティと使いやすさを両立したフィンテックアプリのUI/UX設計・開発',
    longDescription: '従来の銀行アプリの使いにくさを解決し、より直感的で安全な金融サービスを提供するモバイルアプリを開発。生体認証、AI家計管理、投資アドバイスなど先進的な機能を搭載。',
    image: '/projects/fintech-hero.jpg',
    gallery: ['/projects/fintech-1.jpg', '/projects/fintech-2.jpg', '/projects/fintech-3.jpg'],
    technologies: ['React Native', 'TypeScript', 'Node.js', 'PostgreSQL', 'AWS', 'Stripe'],
    client: 'ネオファイナンス株式会社',
    year: '2024',
    duration: '6ヶ月',
    team: ['UXデザイナー', 'iOS開発', 'Android開発', 'バックエンド開発', 'セキュリティエンジニア'],
    results: [
      { metric: 'アプリストア評価', value: '4.8★', description: '両プラットフォーム平均評価' },
      { metric: 'DAU', value: '45,000人', description: 'リリース後6ヶ月時点' },
      { metric: 'ユーザー継続率', value: '78%', description: '3ヶ月後の継続利用率' },
    ],
    testimonial: {
      text: '複雑な金融システムをこれほど分かりやすく、美しくデザインできるとは思いませんでした。ユーザーからの反応も上々です。',
      author: '佐藤 健太郎',
      position: 'プロダクトマネージャー',
      company: 'ネオファイナンス株式会社',
      avatar: '/testimonials/sato.jpg'
    },
    challenges: [
      '金融業界の厳格なセキュリティ要件',
      '複雑な金融情報の直感的な表示',
      'iOS/Androidの一貫したUX'
    ],
    solutions: [
      'ゼロトラストセキュリティアーキテクチャの採用',
      'データビジュアライゼーションライブラリの独自カスタマイズ',
      'デザインシステムによる統一されたコンポーネント設計'
    ],
    features: [
      '生体認証ログイン',
      'AI家計簿機能',
      'リアルタイム投資情報',
      'プッシュ通知'
    ],
    url: 'https://neofinance-app.jp',
    github: 'https://github.com/neofinance/mobile-app',
    featured: true,
    status: 'completed'
  },
  {
    id: 'ecommerce-platform',
    title: 'ファッションECプラットフォーム',
    category: 'e-commerce',
    description: '高級ファッションブランド向けの統合ECプラットフォーム開発',
    longDescription: '日本発の高級ファッションブランドの海外展開を支援するため、多言語・多通貨対応のECプラットフォームを開発。在庫管理から配送まで一元管理できるダッシュボードも同時構築。',
    image: '/projects/fashion-hero.jpg',
    gallery: ['/projects/fashion-1.jpg', '/projects/fashion-2.jpg', '/projects/fashion-3.jpg'],
    technologies: ['Next.js', 'Shopify API', 'Stripe', 'Algolia', 'Vercel', 'Sanity'],
    client: '株式会社プレミアムファッション',
    year: '2023',
    duration: '4ヶ月',
    team: ['UXデザイナー', 'フロントエンド開発', 'バックエンド開発', 'DevOpsエンジニア'],
    results: [
      { metric: '海外売上', value: '280%', description: 'プラットフォーム導入後の増加率' },
      { metric: 'コンバージョン率', value: '3.4%', description: '業界平均の1.8倍' },
      { metric: 'ページ表示速度', value: '0.9秒', description: 'モバイルでの平均読み込み時間' },
    ],
    challenges: [
      '複数通貨・税制への対応',
      '高解像度商品画像の最適化',
      '在庫管理システムとの連携'
    ],
    solutions: [
      'Shopify Marketsを活用したマルチリージョン対応',
      'CDN配信とWebP変換による画像最適化',
      'GraphQL APIを用いたリアルタイム在庫同期'
    ],
    features: [
      '多言語対応（8言語）',
      '複数通貨決済',
      'AIレコメンデーション',
      '在庫管理ダッシュボード'
    ],
    url: 'https://premium-fashion.com',
    featured: true,
    status: 'completed'
  },
  {
    id: 'saas-dashboard',
    title: 'SaaSダッシュボードUI',
    category: 'web-development',
    description: 'データ分析SaaSのインタラクティブなダッシュボード設計・開発',
    longDescription: '複雑なデータを直感的に理解できるダッシュボードUI。リアルタイムデータの可視化、カスタマイズ可能なウィジェット、チーム collaboration 機能を実装。',
    image: '/projects/saas-hero.jpg',
    gallery: ['/projects/saas-1.jpg', '/projects/saas-2.jpg', '/projects/saas-3.jpg'],
    technologies: ['React', 'D3.js', 'Chart.js', 'Socket.io', 'Redis', 'Docker'],
    client: 'データインサイト株式会社',
    year: '2023',
    duration: '5ヶ月',
    team: ['UIデザイナー', 'フロントエンド開発', 'データエンジニア'],
    results: [
      { metric: 'ユーザー満足度', value: '92%', description: 'NPS調査結果' },
      { metric: '作業効率', value: '65%', description: 'データ分析タスクの短縮率' },
      { metric: '月間アクティブユーザー', value: '12,000人', description: 'リリース後6ヶ月時点' },
    ],
    challenges: [
      '大量データのリアルタイム処理',
      'カスタマイズ性と使いやすさの両立',
      'レスポンシブ対応でのチャート表示'
    ],
    solutions: [
      'WebSocketとRedisによるリアルタイム更新システム',
      'ドラッグ&ドロップUIによる直感的カスタマイズ',
      'SVGベースのレスポンシブチャートライブラリ開発'
    ],
    features: [
      'リアルタイムデータ更新',
      'カスタマイズ可能ウィジェット',
      'データエクスポート',
      'チーム共有機能'
    ],
    url: 'https://datainsight-dashboard.jp',
    featured: false,
    status: 'completed'
  },
  {
    id: 'restaurant-app',
    title: 'レストラン予約アプリ',
    category: 'mobile-app',
    description: 'レストランとお客様をつなぐ革新的な予約・決済アプリ',
    longDescription: 'コロナ禍でのニーズに応えて開発した、非接触での予約・注文・決済が可能なレストランアプリ。QRコードによるテーブル注文システムも連携。',
    image: '/projects/restaurant-hero.jpg',
    gallery: ['/projects/restaurant-1.jpg', '/projects/restaurant-2.jpg'],
    technologies: ['Flutter', 'Firebase', 'Stripe', 'Google Maps API'],
    client: 'フードテック株式会社',
    year: '2023',
    duration: '3ヶ月',
    team: ['UXデザイナー', 'Flutter開発', 'バックエンド開発'],
    results: [
      { metric: '導入店舗数', value: '350店', description: 'サービス開始1年での導入数' },
      { metric: '予約処理時間', value: '40%短縮', description: '従来システム比' },
      { metric: 'ユーザー満足度', value: '4.6★', description: 'アプリストア平均評価' },
    ],
    challenges: [
      '多様な店舗オペレーションへの対応',
      'オフライン環境での動作保証',
      '決済セキュリティの確保'
    ],
    solutions: [
      '店舗タイプ別のカスタマイズ可能テンプレート',
      'ローカルDBとの同期によるオフライン対応',
      'PCI DSS準拠の決済システム実装'
    ],
    features: [
      '事前予約・注文',
      'QRコード決済',
      '待ち時間通知',
      '店舗管理ダッシュボード'
    ],
    featured: false,
    status: 'completed'
  },
  {
    id: 'portfolio-ai-writer',
    title: 'AI Writer Portfolio',
    category: 'web-design',
    description: 'AIライターの個性を表現するパーソナルポートフォリオサイト',
    longDescription: 'AI技術を活用したライティングサービスを提供するフリーランスのためのポートフォリオサイト。テクノロジーと人間らしさのバランスを表現。',
    image: '/projects/ai-writer-hero.jpg',
    gallery: ['/projects/ai-writer-1.jpg', '/projects/ai-writer-2.jpg'],
    technologies: ['Gatsby', 'GraphQL', 'Contentful', 'GSAP'],
    client: '山田 智子様（フリーランスライター）',
    year: '2024',
    duration: '2ヶ月',
    team: ['UIデザイナー', 'フロントエンド開発'],
    results: [
      { metric: '問い合わせ数', value: '300%', description: 'サイト公開後3ヶ月での増加' },
      { metric: 'セッション時間', value: '5.2分', description: '平均滞在時間' },
      { metric: '直帰率', value: '25%', description: '業界平均を大幅改善' },
    ],
    challenges: [
      'AIライターの専門性の表現',
      'ポートフォリオ作品の効果的な見せ方',
      'パーソナルブランディングの確立'
    ],
    solutions: [
      'インタラクティブな作品紹介システム',
      'Before/Afterを活用した実績表示',
      '一貫性のあるビジュアルアイデンティティ構築'
    ],
    features: [
      'ライティング実績展示',
      'サービス料金計算機',
      '問い合わせフォーム',
      'ブログ機能'
    ],
    url: 'https://tomoko-ai-writer.com',
    featured: false,
    status: 'completed'
  }
];

export const featuredProjects = projects.filter(project => project.featured);

export const getProjectsByCategory = (category: string): Project[] => {
  if (category === 'all') {
    return projects;
  }
  return projects.filter(project => project.category === category);
};

export const getProjectById = (id: string): Project | undefined => {
  return projects.find(project => project.id === id);
};