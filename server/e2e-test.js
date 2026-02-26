import dotenv from 'dotenv';
dotenv.config();

const BASE_URL = 'http://localhost:3000';

async function testEndpoint(name, path, method = 'POST', body = null) {
  console.log(`\nTesting ${name}...`);
  try {
    let options = {
      method,
      headers: {},
    };

    if (body) {
      options.headers['Content-Type'] = 'application/json';
      options.body = JSON.stringify(body);
    }

    const response = await fetch(`${BASE_URL}${path}`, options);
    const data = await response.json();

    if (response.ok) {
      console.log(`✅ ${name} Success!`);
      if (data.content) {
        const preview = typeof data.content === 'string' ? data.content.substring(0, 50) + '...' : 'Data URL';
        console.log(`   Content: ${preview}`);
      }
    } else {
      console.error(`❌ ${name} Failed (${response.status}):`, data.error || data);
    }
  } catch (error) {
    console.error(`❌ ${name} Error:`, error.message);
  }
}

async function runTests() {
  console.log("🚀 Starting E2E Backend Tests...");
  
  await testEndpoint('Health Check', '/', 'GET');
  await new Promise(r => setTimeout(r, 2000));
  await testEndpoint('Article Generation', '/api/ai/article', 'POST', { prompt: "Short poem about AI" });
  await new Promise(r => setTimeout(r, 2000));
  await testEndpoint('Image Generation', '/api/ai/image', 'POST', { prompt: "Red Apple" });

  console.log("\n🏁 E2E Tests Completed.");
}

runTests();
