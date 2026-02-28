// @ts-ignore - next/server types are available at runtime
import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import { requireAuth } from '@/lib/auth-helpers';
import User from '@/models/User';
import Experience from '@/models/Experience';
// @ts-ignore - mongoose types are available at runtime
import { Types } from 'mongoose';

export async function GET() {
    try {
        // Require authentication
        const authResult = await requireAuth();
        if (authResult.error) {
            return authResult.error;
        }

        const session = authResult.session;
        if (!session?.user?.id) {
            return NextResponse.json(
                { error: 'User ID not found in session' },
                { status: 401 }
            );
        }

        await connectDB();

        // Convert string ID to ObjectId
        const userId = new Types.ObjectId(session.user.id);

        // Get user to access createdAt (join date)
        const user = await User.findById(userId).lean();
        if (!user) {
            return NextResponse.json(
                { error: 'User not found' },
                { status: 404 }
            );
        }

        // MongoDB aggregation to get statistics
        const stats = await Experience.aggregate([
            {
                $match: {
                    userId: userId,
                    isDeleted: { $ne: true }
                }
            },
            {
                $group: {
                    _id: null,
                    experiencesCount: { $sum: 1 },
                    totalHelpfulVotes: { $sum: '$helpfulCount' },
                    // Get the most recent activity date for streak calculation
                    lastActivityDate: { $max: '$createdAt' }
                }
            }
        ]);

        // Calculate activity streak
        // Activity streak: consecutive days with at least one experience
        // For simplicity, we'll calculate based on recent activity
        let activityStreak = 0;
        
        if (stats.length > 0 && stats[0].lastActivityDate) {
            // Get all experience dates for this user
            const experienceDates = await Experience.find(
                { userId: userId, isDeleted: { $ne: true } },
                { createdAt: 1 }
            )
                .sort({ createdAt: -1 })
                .lean();

            if (experienceDates.length > 0) {
                // Calculate streak: consecutive days with activity
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                
                let currentDate = new Date(experienceDates[0].createdAt);
                currentDate.setHours(0, 0, 0, 0);
                
                const uniqueDates = new Set<string>();
                experienceDates.forEach((exp: { createdAt: Date }) => {
                    const date = new Date(exp.createdAt);
                    date.setHours(0, 0, 0, 0);
                    uniqueDates.add(date.toISOString());
                });

                // Sort dates descending
                const sortedDates = Array.from(uniqueDates)
                    .map(d => new Date(d))
                    .sort((a, b) => b.getTime() - a.getTime());

                // Calculate streak from today backwards
                let checkDate = new Date(today);
                let streakCount = 0;
                
                for (const activityDate of sortedDates) {
                    const activityDateOnly = new Date(activityDate);
                    activityDateOnly.setHours(0, 0, 0, 0);
                    
                    // If the activity date matches the check date, increment streak
                    if (activityDateOnly.getTime() === checkDate.getTime()) {
                        streakCount++;
                        // Move to previous day
                        checkDate.setDate(checkDate.getDate() - 1);
                    } else if (activityDateOnly.getTime() < checkDate.getTime()) {
                        // If we've passed the check date, break
                        break;
                    }
                }
                
                activityStreak = streakCount;
            }
        }

        const result = {
            experiencesCount: stats.length > 0 ? stats[0].experiencesCount : 0,
            helpfulVotes: stats.length > 0 ? stats[0].totalHelpfulVotes : 0,
            joinDate: user.createdAt ? new Date(user.createdAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            }) : 'N/A',
            activityStreak: activityStreak
        };

        return NextResponse.json(result);
    } catch (error) {
        console.error('GET /api/user/stats error:', error);
        return NextResponse.json(
            { error: (error as Error).message || 'Internal Server Error' },
            { status: 500 }
        );
    }
}

