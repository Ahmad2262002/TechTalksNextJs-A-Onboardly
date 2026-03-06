import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Experience from '@/models/Experience';
import { requireAuth } from '@/lib/auth-helpers';

type RouteContext = {
    params: Promise<{ id: string }>;
};

export async function POST(request: Request, context: RouteContext) {
    try {
        // Only logged-in users can upvote
        const { error, session } = await requireAuth();
        if (error) return error;

        await connectDB();
        const { id } = await context.params;

        const experience = await Experience.findOne({
            _id: id,
            isDeleted: false,
        });

        if (!experience) {
            return NextResponse.json(
                { error: 'Experience not found' },
                { status: 404 }
            );
        }

        // Simplistic upvote logic for now (could be expanded to track individual user votes to prevent duplicate upvoting)
        experience.helpfulCount = (experience.helpfulCount || 0) + 1;
        await experience.save();

        return NextResponse.json({
            message: 'Helpful vote recorded',
            helpfulCount: experience.helpfulCount
        });
    } catch (error) {
        console.error('POST /api/experience/[id]/helpful error:', error);
        return NextResponse.json(
            { error: (error as Error).message || 'Internal Server Error' },
            { status: 500 }
        );
    }
}
