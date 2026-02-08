import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Company from '@/models/Company';

export async function GET() {
    try {
        await connectDB();

        // Fetch all companies, sorted by name
        const companies = await Company.find({})
            .select('_id name logoUrl domain')
            .sort({ name: 1 })
            .lean();

        return NextResponse.json(companies);
    } catch (error) {
        console.error('GET /api/companies error:', error);
        return NextResponse.json(
            { error: (error as Error).message || 'Internal Server Error' },
            { status: 500 }
        );
    }
}
