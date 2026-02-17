import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Experience from '@/models/Experience';
import { subWeeks, startOfISOWeek, getISOWeek, getISOWeekYear } from "date-fns";


export async function GET() {
    try {
        const now = new Date();
        const startDate = subWeeks(now, 12);

        await connectDB();

        const aggregationResult = await Experience.aggregate([
            {
                $match: {
                    createdAt: { $gte: startDate },
                },
            },
            {
                $group: {
                    _id: {
                        year: { $isoWeekYear: "$createdAt" },
                        week: { $isoWeek: "$createdAt" },
                    },
                    count: { $sum: 1 },
                },
            },
            {
                $sort: {
                    "_id.year": 1,
                    "_id.week": 1,
                },
            },
        ]);

        const buckets = [];

        for (let i = 11; i >= 0; i--) {
            const date = subWeeks(startOfISOWeek(now), i);
            buckets.push({
                year: getISOWeekYear(date),
                week: getISOWeek(date),
                count: 0,
            });
        }

        const finalData = buckets.map((bucket) => {
            const found = aggregationResult.find(
                (item) =>
                    item._id.year === bucket.year &&
                    item._id.week === bucket.week
            );

            return {
                ...bucket,
                count: found ? found.count : 0,
            };
        });

        return NextResponse.json(finalData);
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
