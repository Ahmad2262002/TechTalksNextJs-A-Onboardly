import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Experience from '@/models/Experience';

export async function GET() {
    try {
        await connectDB();

        const counts = await Experience.aggregate([
            {
                $group: {
                    _id: "$timePeriod",
                    count: { $sum: 1 }
                }
            }
        ]);

        const result: Record<string, number> = {};

        counts.forEach((item: any) => {
            result[item._id] = item.count;
        });

        return NextResponse.json(result);


    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }

}

