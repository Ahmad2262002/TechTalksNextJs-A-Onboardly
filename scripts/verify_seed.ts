const { seed } = require('./lib/seed');
const mongoose = require('mongoose');

async function test() {
    try {
        console.log('Starting verification script...');
        await seed();
        console.log('Verification script completed.');
        process.exit(0);
    } catch (err) {
        console.error('Verification script failed:', err);
        process.exit(1);
    }
}

test();
