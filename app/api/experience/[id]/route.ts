import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Experience from '@/models/Experience';
import { requireAuth, verifyOwnership } from '@/lib/auth-helpers';
import { updateExperienceSchema } from '@/lib/validations/experience';

type RouteContext = {
    params: Promise<{ id: string }>;
};

export async function GET(request: Request, context: RouteContext) {
    try {
        await connectDB();
        const { id } = await context.params;

        const experience = await Experience.findOne({
            _id: id,
            isDeleted: false,
        }).populate('companyId', 'name logoUrl domain');

        if (!experience) {
            return NextResponse.json(
                { error: 'Experience not found' },
                { status: 404 }
            );
        }

        // Hide userId for anonymous experiences
        if (experience.isAnonymous) {
            const expObj = experience.toObject();
            return NextResponse.json({ ...expObj, userId: null });
        }

        return NextResponse.json(experience);
    } catch (error) {
        console.error('GET /api/experience/[id] error:', error);
        return NextResponse.json(
            { error: (error as Error).message || 'Internal Server Error' },
            { status: 500 }
        );
    }
}

export async function PUT(request: Request, context: RouteContext) {
    try {
        // Check authentication
        const { error, session } = await requireAuth();
        if (error) return error;

        await connectDB();
        const { id } = await context.params;
        const body = await request.json();

        // Find the experience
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

        // Verify ownership
        const ownershipError = verifyOwnership(
            experience.userId.toString(),
            session!.user!.id!
        );
        if (ownershipError) return ownershipError;

        // Validate request body
        const validationResult = updateExperienceSchema.safeParse(body);
        if (!validationResult.success) {
            return NextResponse.json(
                {
                    error: 'Validation failed',
                    details: validationResult.error.flatten().fieldErrors,
                },
                { status: 400 }
            );
        }

        const data = validationResult.data;

        // Update experience
        Object.assign(experience, data);
        await experience.save();

        return NextResponse.json(experience);
    } catch (error) {
        console.error('PUT /api/experience/[id] error:', error);
        return NextResponse.json(
            { error: (error as Error).message || 'Internal Server Error' },
            { status: 500 }
        );
    }
}

export async function DELETE(request: Request, context: RouteContext) {
    try {
        // Check authentication
        const { error, session } = await requireAuth();
        if (error) return error;

        await connectDB();
        const { id } = await context.params;

        // Find the experience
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

        // Verify ownership
        const ownershipError = verifyOwnership(
            experience.userId.toString(),
            session!.user!.id!
        );
        if (ownershipError) return ownershipError;

        // Soft delete
        experience.isDeleted = true;
        await experience.save();

        return NextResponse.json({
            message: 'Experience deleted successfully',
        });
    } catch (error) {
        console.error('DELETE /api/experience/[id] error:', error);
        return NextResponse.json(
            { error: (error as Error).message || 'Internal Server Error' },
            { status: 500 }
        );
    }
}
