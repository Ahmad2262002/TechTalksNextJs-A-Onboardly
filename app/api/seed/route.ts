import { NextResponse } from 'next/server';
import { seed } from '@/lib/seed';

export async function GET() {
    try {
        await seed();
        return NextResponse.json({ message: 'Database seeded successfully' });
    } catch (error) {
        return NextResponse.json(
            { error: (error as Error).message || 'Seeding failed' },
            { status: 500 }
        );
    }
}
