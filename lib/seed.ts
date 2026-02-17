import User from '../models/User';
import Company from '../models/Company';
import Experience from '../models/Experience';
import mongoose from 'mongoose';
// import dotenv from 'dotenv';
// import path from 'path';

// // Load environment variables from .env.local
// dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

const SEED_DATA = {
    companies: [
        {
            name: 'TechTalks Academy',
            domain: 'techtalks.ai',
            description: 'Premier tech education platform.',
            industry: 'Education',
            logoUrl: 'https://techtalks.ai/logo.png'
        },
        {
            name: 'Onboardly Corp',
            domain: 'onboardly.com',
            description: 'HR and onboarding specialists.',
            industry: 'Technology',
            logoUrl: 'https://onboardly.com/logo.png'
        }
    ],
    users: [
        {
            name: 'Admin User',
            email: 'admin@techtalks.ai',
            role: 'admin',
            image: 'https://i.pravatar.cc/150?u=admin'
        },
        {
            name: 'John Doe',
            email: 'john@onboardly.com',
            role: 'user',
            image: 'https://i.pravatar.cc/150?u=john'
        }
    ],
    experiences: [
        {
            title: 'Please read the docs first',
            type: 'Tip',
            content: 'Always check the onboarding documentation in Notion first.',
            expectation: 'I expected to be spoon-fed information.',
            tags: ['documentation', 'notion'],
            timePeriod: 'Week 1',
            helpfulCount: 5,
            isAnonymous: false,
            isDeleted: false
        },
        {
            title: 'VPN Setup Nightmare',
            type: 'Warning',
            content: 'Setup for the local dev environment can take up to 2 days due to VPN issues.',
            expectation: 'Quick 1 hour setup.',
            tags: ['vpn', 'setup'],
            timePeriod: 'Week 1',
            helpfulCount: 12,
            isAnonymous: true,
            isDeleted: false
        },
        {
            title: 'Jargon Overload',
            type: 'Struggle',
            content: 'The first sprint was overwhelming with too many new terms.',
            expectation: 'Gradual introduction to terms.',
            tags: ['sprint', 'jargon', 'documentation'],
            timePeriod: 'Month 1',
            helpfulCount: 3,
            isAnonymous: false,
            isDeleted: false
        }
    ]
};

export async function seed() {
    try {
        const { default: connectDB } = await import('./db');
        await connectDB();
        console.log('Seeding database...');

        // Clear existing data
        await Company.deleteMany({});
        await User.deleteMany({});
        await Experience.deleteMany({});

        // Create Companies
        const createdCompanies = await Company.create(SEED_DATA.companies);
        console.log(`Created ${createdCompanies.length} companies.`);

        // Create Users
        const usersWithIds = SEED_DATA.users.map((user, index) => ({
            ...user,
            companyId: createdCompanies[index % createdCompanies.length]._id
        }));
        const createdUsers = await User.create(usersWithIds);
        console.log(`Created ${createdUsers.length} users.`);

        // Create Experiences
        const experiencesWithIds = SEED_DATA.experiences.map((exp, index) => ({
            ...exp,
            userId: createdUsers[index % createdUsers.length]._id,
            companyId: createdUsers[index % createdUsers.length].companyId
        }));
        await Experience.create(experiencesWithIds);
        console.log(`Created ${experiencesWithIds.length} experiences.`);

        console.log('Successfully seeded database!');
    } catch (error) {
        console.error('Seeding error:', error);
    } finally {
        // Note: We don't close the connection here if it's reused by Next.js
    }
}
