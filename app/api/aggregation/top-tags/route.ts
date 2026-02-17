import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Experience from '@/models/Experience';

export async function GET() {
    try {
        await connectDB();

        const topTags = await Experience.aggregate([
            {
                $unwind: "$tags"
            },
            {
                $group: {
                    _id: "$tags",
                    count: { $sum: 1 }
                }
            },
            {
                $sort: { count: -1 }
            },
            {
                $limit: 10
            }
        ]);


        const result = topTags.map(tag => ({
            tag: tag._id,
            count: tag.count
        }));


        return NextResponse.json(result);


    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }

}

