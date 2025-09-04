/**
 * DEMO RUNNER - How to Run the Electron POS Demo
 * ==============================================
 * This script shows how to run the performance demos
 */

import { electronPOSService, webPOSService, runComparison } from './services/electron-pos';

// === DEMO MENU === //
console.log(`
🚀 ELECTRON POS DEMO RUNNER
===========================

Available Demos:
1️⃣  Electron Performance Demo  - Shows direct database speed
2️⃣  Web API Comparison Demo    - Compares with API calls  
3️⃣  Full Architecture Demo     - Side-by-side comparison
4️⃣  Quick POS Demo            - Simple POS workflow
5️⃣  Database Health Check     - Verify connection

`);

async function runDemo(demoNumber: number) {
  console.log(`\n🎯 Running Demo ${demoNumber}...\n`);

  try {
    switch (demoNumber) {
      case 1:
        console.log('🖥️  ELECTRON PERFORMANCE DEMO');
        console.log('===============================');
        await electronPOSService.performanceDemo();
        break;

      case 2:
        console.log('🌐 WEB API COMPARISON DEMO');
        console.log('==========================');
        await webPOSService.quickDemo();
        break;

      case 3:
        console.log('🏗️  FULL ARCHITECTURE COMPARISON');
        console.log('=================================');
        await runComparison();
        break;

      case 4:
        console.log('🛒 QUICK POS WORKFLOW DEMO');
        console.log('==========================');
        await electronPOSService.quickDemo();
        break;

      case 5:
        console.log('💊 DATABASE HEALTH CHECK');
        console.log('========================');
        const health = await electronPOSService.checkDatabaseConnection();
        console.log('Status:', health);
        break;

      default:
        console.log('❌ Invalid demo number. Choose 1-5.');
    }
  } catch (error) {
    console.error('❌ Demo failed:', error);
  }
}

// === RUN ALL DEMOS === //
async function runAllDemos() {
  console.log('🎪 RUNNING ALL DEMOS\n');
  
  for (let i = 1; i <= 5; i++) {
    await runDemo(i);
    console.log('\n' + '='.repeat(50) + '\n');
  }
  
  console.log('🎉 ALL DEMOS COMPLETE!');
}

// === EXPORTS === //
export { runDemo, runAllDemos };

// === AUTO-RUN === //
const demoArg = process.argv[2];

if (demoArg === 'all') {
  runAllDemos().catch(console.error);
} else if (demoArg && !isNaN(parseInt(demoArg))) {
  runDemo(parseInt(demoArg)).catch(console.error);
} else if (require.main === module) {
  console.log('Usage:');
  console.log('  node demo-runner.js 1     # Run demo 1');
  console.log('  node demo-runner.js all   # Run all demos');
  console.log('  node demo-runner.js       # Show usage');
}
