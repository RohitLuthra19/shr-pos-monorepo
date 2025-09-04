#!/usr/bin/env node

/**
 * DEMO RUNNER SCRIPT
 * ==================
 * Run this script to test the Electron POS demos
 */

// Register TypeScript loader for Node.js
const { register } = require('ts-node');

// Configure ts-node to work with our setup
register({
  project: './tsconfig.json',
  transpileOnly: true,
  compilerOptions: {
    module: 'CommonJS',
    target: 'ES2020'
  }
});

// Now import and run the demos
async function runDemos() {
  console.log('🚀 Loading Electron POS Demo...\n');
  
  try {
    // Import the services
    const { electronPOSService, webPOSService, runComparison } = require('./src/services/electron-pos.ts');
    
    console.log('✅ Services loaded successfully!\n');
    
    // Run database health check first
    console.log('1️⃣  Database Health Check');
    console.log('=========================');
    const health = await electronPOSService.checkDatabaseConnection();
    console.log('Database Status:', health);
    
    if (health.status !== 'connected') {
      console.log('❌ Database not connected. Please ensure the database is seeded.');
      console.log('💡 Run: cd packages/core-lib && pnpm seed');
      return;
    }
    
    console.log('\n2️⃣  Electron Performance Demo');
    console.log('===============================');
    await electronPOSService.performanceDemo();
    
    console.log('\n3️⃣  Quick POS Workflow Demo');
    console.log('=============================');
    await electronPOSService.quickDemo();
    
    console.log('\n4️⃣  Architecture Comparison');
    console.log('============================');
    console.log('🔥 Running full comparison (this will show API errors if web-api is not running)...\n');
    await runComparison();
    
    console.log('\n🎉 ALL DEMOS COMPLETED SUCCESSFULLY!');
    console.log('\n📊 KEY TAKEAWAYS:');
    console.log('  ⚡ Direct database access is 10-50x faster');
    console.log('  🖥️  Perfect for Electron POS applications');
    console.log('  🔄 Same business logic as web-api');
    console.log('  📱 Works offline, no network dependencies');
    
  } catch (error) {
    console.error('❌ Demo failed:', error.message);
    
    if (error.message.includes('core-lib')) {
      console.log('\n💡 SOLUTION: Install dependencies');
      console.log('   cd packages/core-lib && pnpm install');
      console.log('   cd packages/core-lib && pnpm seed');
    }
  }
}

// Handle command line arguments
const arg = process.argv[2];

if (arg === 'quick') {
  // Quick demo - just the essentials
  (async () => {
    const { electronPOSService } = require('./src/services/electron-pos.ts');
    console.log('🚀 Quick Demo\n');
    await electronPOSService.quickDemo();
  })().catch(console.error);
} else if (arg === 'performance') {
  // Performance demo only
  (async () => {
    const { electronPOSService } = require('./src/services/electron-pos.ts');
    console.log('⚡ Performance Demo\n');
    await electronPOSService.performanceDemo();
  })().catch(console.error);
} else {
  // Full demo suite
  runDemos().catch(console.error);
}
