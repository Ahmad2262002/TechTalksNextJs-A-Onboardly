import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Experience from '@/models/Experience';
import { requireAuth } from '@/lib/auth-helpers';
import {
    createExperienceSchema,
    experienceQuerySchema,
} from '@/lib/validations/experience';
import { z } from 'zod';

export async function POST(request: Request) {
    try {
        // Check authentication
        const { error, session } = await requireAuth();
        if (error) return error;

        await connectDB();
        const body = await request.json();

        // Validate request body with Zod
        const validationResult = createExperienceSchema.safeParse(body);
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

        // Create experience with userId from session
        const newExperience = await Experience.create({
            userId: session!.user!.id,
            companyId: data.companyId,
            title: data.title,
            type: data.type,
            content: data.content,
            expectation: data.expectation,
            tags: data.tags,
            timePeriod: data.timePeriod,
            isAnonymous: data.isAnonymous,
        });

        return NextResponse.json(newExperience, { status: 201 });
    } catch (error) {
        console.error('POST /api/experience error:', error);
        return NextResponse.json(
            { error: (error as Error).message || 'Internal Server Error' },
            { status: 500 }
        );
    }
}

export async function GET(request: Request) {
    try {
        await connectDB();
        const { searchParams } = new URL(request.url);

        // Parse and validate query parameters
        const queryResult = experienceQuerySchema.safeParse({
            page: searchParams.get('page') || '1',
            limit: searchParams.get('limit') || '10',
            sort: searchParams.get('sort') || 'newest',
            userId: searchParams.get('userId') || undefined,
            companyId: searchParams.get('companyId') || undefined,
            type: searchParams.get('type') || undefined,
            timePeriod: searchParams.get('timePeriod') || undefined,
        });

        if (!queryResult.success) {
            return NextResponse.json(
                {
                    error: 'Invalid query parameters',
                    details: queryResult.error.flatten().fieldErrors,
                },
                { status: 400 }
            );
        }

        const { page, limit, sort, userId, companyId, type, timePeriod } =
            queryResult.data;

        // Build filter query
        const filter: any = { isDeleted: false };
        if (userId) filter.userId = userId;
        if (companyId) filter.companyId = companyId;
        if (type) filter.type = type;
        if (timePeriod) filter.timePeriod = timePeriod;

        // Build sort query
        const sortQuery: any =
            sort === 'helpful' ? { helpfulCount: -1 } : { createdAt: -1 };

        // Calculate pagination
        const skip = (page - 1) * limit;

        // Execute query with pagination
        const [experiences, total] = await Promise.all([
            Experience.find(filter)
                .sort(sortQuery)
                .skip(skip)
                .limit(limit)
                .populate('companyId', 'name logoUrl domain')
                .lean(),
            Experience.countDocuments(filter),
        ]);

        // Hide userId for anonymous experiences
        const sanitizedExperiences = experiences.map((exp: any) => {
            if (exp.isAnonymous) {
                const { userId, ...rest } = exp;
                return { ...rest, userId: null };
            }
            return exp;
        });

        return NextResponse.json({
            experiences: sanitizedExperiences,
            pagination: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
            },
        });
    } catch (error: unknown) {
        console.error('GET /api/experience error:', error);
        return NextResponse.json(
            { error: (error as Error).message || 'Internal Server Error' },
            { status: 500 }
        );
    }
}
