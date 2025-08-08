import './globals.css'
import { Inter, Noto_Sans_JP } from 'next/font/google'
import Script from 'next/script'

// Font optimization
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

const notoSansJP = Noto_Sans_JP({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-noto-sans-jp',
})

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {

  return (
    <html lang="ja" className={`${inter.variable} ${notoSansJP.variable}`}>
      <head>
        {/* Enhanced metadata */}
        <title>LP Portfolio - プロフェッショナルポートフォリオプラットフォーム</title>
        <meta name="description" content="プロフェッショナルなオンラインポートフォリオを作成し、あなたのクリエイティブな才能を世界に発信。業界認定の高品質テンプレートと直感的なエディターで、印象的なポートフォリオサイトを簡単構築。" />
        <meta name="keywords" content="ポートフォリオ,Webデザイン,クリエイター,オンラインポートフォリオ,プロフェッショナル,デザインテンプレート,portfolio,web design,creative portfolio,professional website" />
        <meta name="author" content="LP Portfolio Team" />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <meta name="googlebot" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        
        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="ja_JP" />
        <meta property="og:site_name" content="LP Portfolio" />
        <meta property="og:title" content="LP Portfolio - プロフェッショナルポートフォリオプラットフォーム" />
        <meta property="og:description" content="プロフェッショナルなオンラインポートフォリオを作成し、あなたのクリエイティブな才能を世界に発信" />
        <meta property="og:url" content="https://lp-portfolio.vercel.app" />
        <meta property="og:image" content="https://lp-portfolio.vercel.app/og-image.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="LP Portfolio - プロフェッショナルポートフォリオプラットフォーム" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@lp_portfolio" />
        <meta name="twitter:creator" content="@lp_portfolio" />
        <meta name="twitter:title" content="LP Portfolio - プロフェッショナルポートフォリオプラットフォーム" />
        <meta name="twitter:description" content="プロフェッショナルなオンラインポートフォリオを作成し、あなたのクリエイティブな才能を世界に発信" />
        <meta name="twitter:image" content="https://lp-portfolio.vercel.app/twitter-image.png" />

        {/* Icons and manifest */}
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="mask-icon" href="/safari-pinned-tab.svg" color="#000000" />
        <link rel="manifest" href="/manifest.json" />
        
        {/* Theme colors */}
        <meta name="theme-color" content="#667eea" />
        <meta name="msapplication-TileColor" content="#667eea" />
        <meta name="msapplication-config" content="/browserconfig.xml" />

        {/* Canonical URL */}
        <link rel="canonical" href="https://lp-portfolio.vercel.app" />

        {/* Preload critical fonts */}
        <link
          rel="preload"
          href="/fonts/inter-var.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/noto-sans-jp-var.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />

        {/* DNS prefetch for external resources */}
        <link rel="dns-prefetch" href="//www.googletagmanager.com" />
        <link rel="dns-prefetch" href="//www.google-analytics.com" />
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        <link rel="dns-prefetch" href="//fonts.gstatic.com" />

        {/* Preconnect to speed up external resources */}
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* Critical CSS for above-the-fold content */}
        <style
          dangerouslySetInnerHTML={{
            __html: `
              /* Critical CSS */
              :root {
                --font-inter: ${inter.style.fontFamily};
                --font-noto-sans-jp: ${notoSansJP.style.fontFamily};
              }
              
              * {
                box-sizing: border-box;
              }
              
              body {
                font-family: var(--font-noto-sans-jp), var(--font-inter), system-ui, -apple-system, sans-serif;
                line-height: 1.6;
                -webkit-font-smoothing: antialiased;
                -moz-osx-font-smoothing: grayscale;
                text-rendering: optimizeSpeed;
              }
              
              .animate-float {
                animation: float 6s ease-in-out infinite;
              }
              
              @keyframes float {
                0%, 100% { transform: translateY(0px); }
                50% { transform: translateY(-20px); }
              }
              
              .text-gradient {
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                background-clip: text;
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
              }
            `,
          }}
        />
      </head>
      <body className="antialiased" role="document">
        {/* Google Analytics */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}', {
              page_title: document.title,
              page_location: window.location.href,
              anonymize_ip: true,
              allow_google_signals: false,
              allow_ad_personalization_signals: false,
            });
          `}
        </Script>

        {/* Service Worker registration for offline functionality */}
        <Script id="sw-register" strategy="afterInteractive">
          {`
            if ('serviceWorker' in navigator) {
              window.addEventListener('load', function() {
                navigator.serviceWorker.register('/sw.js').then(function(registration) {
                  console.log('SW registered: ', registration);
                }).catch(function(registrationError) {
                  console.log('SW registration failed: ', registrationError);
                });
              });
            }
          `}
        </Script>

        {/* Structured Data - Organization */}
        <Script
          id="structured-data-organization"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'LP Portfolio',
              description: 'プロフェッショナルなオンラインポートフォリオプラットフォーム',
              url: 'https://lp-portfolio.vercel.app',
              logo: 'https://lp-portfolio.vercel.app/logo.png',
              contactPoint: {
                '@type': 'ContactPoint',
                telephone: '+81-3-1234-5678',
                contactType: 'Customer Service',
                availableLanguage: ['ja', 'en']
              },
              sameAs: [
                'https://twitter.com/lp_portfolio',
                'https://facebook.com/lp.portfolio',
                'https://linkedin.com/company/lp-portfolio'
              ]
            })
          }}
        />

        {/* Structured Data - Website */}
        <Script
          id="structured-data-website"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              name: 'LP Portfolio',
              alternateName: 'エルピーポートフォリオ',
              url: 'https://lp-portfolio.vercel.app',
              description: 'プロフェッショナルなオンラインポートフォリオを作成し、あなたのクリエイティブな才能を世界に発信',
              publisher: {
                '@type': 'Organization',
                name: 'LP Portfolio',
              },
              potentialAction: {
                '@type': 'SearchAction',
                target: {
                  '@type': 'EntryPoint',
                  urlTemplate: 'https://lp-portfolio.vercel.app/search?q={search_term_string}'
                },
                'query-input': 'required name=search_term_string'
              }
            })
          }}
        />

        {/* Accessibility navigation */}
        <div id="skip-links" className="sr-only focus-within:not-sr-only focus-within:fixed focus-within:top-0 focus-within:left-0 focus-within:w-full focus-within:bg-black focus-within:text-white focus-within:z-[9999] focus-within:p-2">
          <a 
            href="#main-content" 
            className="inline-block mr-4 p-2 bg-primary-600 text-white rounded focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary-600"
          >
            メインコンテンツにスキップ
          </a>
          <a 
            href="#navigation" 
            className="inline-block mr-4 p-2 bg-primary-600 text-white rounded focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary-600"
          >
            ナビゲーションにスキップ
          </a>
          <a 
            href="#contact" 
            className="inline-block p-2 bg-primary-600 text-white rounded focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary-600"
          >
            お問い合わせにスキップ
          </a>
        </div>

        <div role="banner" id="navigation">
          {/* Navigation will be rendered here */}
        </div>
        
        <main id="main-content" role="main">
          {children}
        </main>
        
        {/* Screen reader announcements */}
        <div 
          id="sr-announcements" 
          className="sr-only" 
          role="status" 
          aria-live="polite" 
          aria-atomic="true"
        ></div>
        
      </body>
    </html>
  )
}
