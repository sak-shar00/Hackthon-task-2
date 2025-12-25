/**
 * Test script to verify pincode functionality
 * Run this with: node pincode-test.js
 */

import { getPinDetails } from './src/utils/pinApi.js';

// Test pincodes from the local map
const testPincodes = [
  400001, // Mumbai, Maharashtra
  110001, // New Delhi, Delhi
  560001, // Bangalore, Karnataka
  302001, // Jaipur, Rajasthan
  500001  // Hyderabad, Telangana
];

async function testPincodeFunctionality() {
  console.log("Testing Pincode Auto-fill Functionality\n");
  
  for (const pinCode of testPincodes) {
    console.log(`Testing PIN: ${pinCode}`);
    const details = await getPinDetails(pinCode.toString());
    
    if (details) {
      console.log(`✅ Found: ${details.city}, ${details.state}`);
    } else {
      console.log(`❌ Not found`);
    }
    console.log("---");
  }
  
  // Test invalid pincode
  console.log("Testing invalid PIN: 999999");
  const invalidDetails = await getPinDetails("999999");
  if (invalidDetails) {
    console.log(`❌ Unexpected result: ${invalidDetails.city}, ${invalidDetails.state}`);
  } else {
    console.log(`✅ Correctly returned null for invalid PIN`);
  }
}

testPincodeFunctionality().catch(console.error);
