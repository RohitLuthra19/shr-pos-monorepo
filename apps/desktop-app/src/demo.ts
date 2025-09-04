/**
 * ELECTRON POS SERVICE USAGE EXAMPLE
 * ==================================
 * This demonstrates how to use the consolidated Electron POS service
 */

import { electronPOSService, webPOSService, runComparison } from './services/electron-pos.js';

// === QUICK USAGE EXAMPLES === //

async function electronExample() {
  console.log('🖥️  ELECTRON USAGE EXAMPLE\n');

  try {
    // Check database connection
    const dbStatus = await electronPOSService.checkDatabaseConnection();
    console.log('Database status:', dbStatus);

    // Get products (direct database access)
    const products = await electronPOSService.getProducts();
    console.log(`Found ${products.length} products`);

    // Quick sale example
    if (products.length > 0) {
      const firstProduct = products[0];
      if (firstProduct) {
        const saleResult = await electronPOSService.processQuickSale([
          { productId: firstProduct.id, quantity: 2 }
        ]);
        console.log(`Sale completed: $${saleResult.totalAmount}`);
      }
    }

  } catch (error) {
    console.error('Electron example failed:', error);
  }
}

async function webExample() {
  console.log('\n🌐 WEB API USAGE EXAMPLE\n');

  try {
    // Get products via API calls
    const products = await webPOSService.getProducts();
    console.log(`Found ${products.length} products via API`);

  } catch (error) {
    console.error('Web API example failed:', error);
    console.log('💡 Make sure web-api server is running at http://localhost:3001');
  }
}

// === RUN EXAMPLES === //
async function runExamples() {
  console.log('🚀 ELECTRON POS SERVICE EXAMPLES\n');
  console.log('=====================================');
  
  await electronExample();
  await webExample();
  
  console.log('\n=====================================');
  console.log('🔥 RUNNING FULL COMPARISON...\n');
  
  await runComparison();
}

// === EXPORT FOR USE IN ELECTRON APP === //
export { 
  electronPOSService,
  webPOSService,
  runExamples,
  runComparison
};

// Auto-run if executed directly (Node.js check)
if (require.main === module) {
  runExamples().catch(console.error);
}
