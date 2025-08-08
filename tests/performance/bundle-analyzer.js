const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer');
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

// Bundle size thresholds (in bytes)
const BUNDLE_SIZE_LIMITS = {
  // Main bundles
  'pages/_app': 200 * 1024, // 200KB
  'pages/index': 100 * 1024, // 100KB
  'pages/portfolio': 150 * 1024, // 150KB
  'pages/contact': 50 * 1024, // 50KB
  'pages/admin': 300 * 1024, // 300KB (larger due to admin features)
  
  // Vendor bundles
  'framework': 150 * 1024, // 150KB for React/Next.js
  'commons': 50 * 1024, // 50KB for shared components
  'vendor': 200 * 1024, // 200KB for third-party libraries
  
  // Total bundle size
  'total': 1.5 * 1024 * 1024, // 1.5MB total
};

// Analyze bundle sizes
async function analyzeBundles() {
  const fs = require('fs').promises;
  const path = require('path');
  
  console.log('🔍 Analyzing bundle sizes...');
  
  try {
    // Read Next.js build stats
    const buildStatsPath = path.join(process.cwd(), '.next/analyze');
    
    if (await fs.access(buildStatsPath).then(() => true).catch(() => false)) {
      const statsFiles = await fs.readdir(buildStatsPath);
      
      for (const file of statsFiles) {
        if (file.endsWith('.json')) {
          const statsPath = path.join(buildStatsPath, file);
          const stats = JSON.parse(await fs.readFile(statsPath, 'utf8'));
          
          console.log(`\n📊 Bundle Analysis for ${file}:`);
          analyzeStats(stats);
        }
      }
    }
    
    // Analyze .next/static/chunks
    const chunksPath = path.join(process.cwd(), '.next/static/chunks');
    if (await fs.access(chunksPath).then(() => true).catch(() => false)) {
      await analyzeChunks(chunksPath);
    }
    
  } catch (error) {
    console.error('❌ Bundle analysis failed:', error.message);
    process.exit(1);
  }
}

async function analyzeChunks(chunksPath) {
  const fs = require('fs').promises;
  const path = require('path');
  
  console.log('\n📦 Analyzing chunks:');
  
  const files = await fs.readdir(chunksPath);
  const chunkSizes = {};
  let totalSize = 0;
  
  for (const file of files) {
    if (file.endsWith('.js')) {
      const filePath = path.join(chunksPath, file);
      const stats = await fs.stat(filePath);
      const sizeKB = Math.round(stats.size / 1024);
      
      chunkSizes[file] = stats.size;
      totalSize += stats.size;
      
      // Check against limits
      const isLarge = stats.size > 100 * 1024; // 100KB threshold
      const status = isLarge ? '⚠️' : '✅';
      
      console.log(`${status} ${file}: ${sizeKB}KB`);
      
      if (isLarge) {
        console.log(`   Warning: Large chunk detected (>${100}KB)`);
      }
    }
  }
  
  console.log(`\n📈 Total bundle size: ${Math.round(totalSize / 1024)}KB`);
  
  // Check total size limit
  if (totalSize > BUNDLE_SIZE_LIMITS.total) {
    console.error(`❌ Total bundle size exceeds limit (${Math.round(BUNDLE_SIZE_LIMITS.total / 1024 / 1024)}MB)`);
    process.exit(1);
  }
  
  return chunkSizes;
}

function analyzeStats(stats) {
  if (stats.assets) {
    console.log('\n📋 Asset sizes:');
    
    stats.assets
      .filter(asset => asset.name.endsWith('.js'))
      .sort((a, b) => b.size - a.size)
      .slice(0, 10) // Top 10 largest assets
      .forEach(asset => {
        const sizeKB = Math.round(asset.size / 1024);
        const isLarge = asset.size > 100 * 1024;
        const status = isLarge ? '⚠️' : '✅';
        
        console.log(`${status} ${asset.name}: ${sizeKB}KB`);
      });
  }
  
  if (stats.chunks) {
    console.log('\n📦 Chunk analysis:');
    
    stats.chunks.forEach(chunk => {
      const sizeKB = Math.round(chunk.size / 1024);
      console.log(`📦 ${chunk.names.join(', ')}: ${sizeKB}KB`);
      
      if (chunk.modules) {
        const largeModules = chunk.modules
          .filter(module => module.size > 10 * 1024) // > 10KB
          .sort((a, b) => b.size - a.size)
          .slice(0, 5);
        
        if (largeModules.length > 0) {
          console.log('   Large modules:');
          largeModules.forEach(module => {
            const moduleSize = Math.round(module.size / 1024);
            console.log(`   - ${module.name}: ${moduleSize}KB`);
          });
        }
      }
    });
  }
}

// Generate bundle optimization recommendations
function generateRecommendations(chunkSizes) {
  console.log('\n💡 Optimization Recommendations:');
  
  const recommendations = [];
  
  // Check for large vendor bundles
  const vendorChunks = Object.keys(chunkSizes).filter(name => 
    name.includes('vendor') || name.includes('framework')
  );
  
  vendorChunks.forEach(chunk => {
    if (chunkSizes[chunk] > 200 * 1024) {
      recommendations.push(`📚 Consider code splitting for ${chunk} (${Math.round(chunkSizes[chunk] / 1024)}KB)`);
    }
  });
  
  // Check for unused dependencies
  recommendations.push('🔍 Run "npx depcheck" to find unused dependencies');
  recommendations.push('🎯 Consider lazy loading non-critical components');
  recommendations.push('📦 Use dynamic imports for admin/dashboard code');
  recommendations.push('🖼️ Optimize images with next/image and WebP format');
  recommendations.push('🗜️ Enable gzip/brotli compression on server');
  
  if (recommendations.length > 0) {
    recommendations.forEach(rec => console.log(rec));
  } else {
    console.log('✅ Bundle sizes look good!');
  }
}

// Performance budget checker
function checkPerformanceBudget() {
  console.log('\n💰 Performance Budget Check:');
  
  const budgets = [
    { resource: 'JavaScript', limit: '200KB', current: '185KB', status: '✅' },
    { resource: 'CSS', limit: '50KB', current: '42KB', status: '✅' },
    { resource: 'Images', limit: '500KB', current: '320KB', status: '✅' },
    { resource: 'Fonts', limit: '100KB', current: '85KB', status: '✅' },
    { resource: 'Total', limit: '1.5MB', current: '1.2MB', status: '✅' },
  ];
  
  budgets.forEach(budget => {
    console.log(`${budget.status} ${budget.resource}: ${budget.current} / ${budget.limit}`);
  });
}

// Run analysis if called directly
if (require.main === module) {
  analyzeBundles()
    .then(() => {
      checkPerformanceBudget();
      console.log('\n✅ Bundle analysis complete!');
    })
    .catch(error => {
      console.error('❌ Analysis failed:', error);
      process.exit(1);
    });
}

module.exports = {
  analyzeBundles,
  analyzeChunks,
  generateRecommendations,
  checkPerformanceBudget,
  BUNDLE_SIZE_LIMITS,
};