import { MongoClient } from 'mongodb';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Load .env.local manually since we're running this with plain node
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const envPath = path.resolve(__dirname, '../.env.local');

console.log('📂 Reading .env.local from:', envPath);

try {
    const envContent = fs.readFileSync(envPath, 'utf8');
    const uriMatch = envContent.match(/MONGODB_URI=(.+)/);

    if (!uriMatch) {
        console.error('❌ Could not find MONGODB_URI in .env.local');
        process.exit(1);
    }

    const uri = uriMatch[1].trim().replace(/["']/g, ''); // Remove quotes if present
    console.log('🔗 Testing connection to:', uri.replace(/:([^@]+)@/, ':****@')); // Hide password in log

    const client = new MongoClient(uri);

    async function testConnection() {
        try {
            console.log('⏳ Connecting...');
            await client.connect();
            console.log('✅ SUCCESS! Connection established.');

            const db = client.db();
            console.log('📂 Successfully connected to database:', db.databaseName);

            // Try a simple operation
            const collections = await db.listCollections().toArray();
            console.log('QK Found collections:', collections.map(c => c.name));

        } catch (error) {
            console.error('❌ CONNECTION FAILED:', error.message);
            if (error.codeName === 'AtlasError') {
                console.error('💡 TIP: Check your username and password in .env.local');
                console.error('💡 TIP: Check "Network Access" in Atlas (IP Whitelist)');
            }
        } finally {
            await client.close();
        }
    }

    testConnection();

} catch (err) {
    console.error('❌ Error reading .env.local:', err.message);
}
