import { auth, signOut } from "@/auth";
import StatCard from "@/components/dashboard/StatCard";
import StatCardSkeleton from "@/components/dashboard/StatCardSkeleton";
import ExperienceRow from "@/components/dashboard/ExperienceRow";
import ExperienceRowSkeleton from "@/components/dashboard/ExperienceRowSkeleton";
import { Suspense } from "react";
import { LayoutDashboard, ThumbsUp, Calendar, TrendingUp, Plus } from "lucide-react";
import Link from 'next/link';

async function UserStats() {
    // ... existing UserStats code ...
    const session = await auth();

    if (!session?.user?.id) {
        return null;
    }

    // For server-side rendering, we need to make the request differently
    // Since we're in a server component, we can directly call the logic
    const { requireAuth } = await import('@/lib/auth-helpers');
    const { default: connectDB } = await import('@/lib/db');
    const { default: User } = await import('@/models/User');
    const { default: Experience } = await import('@/models/Experience');
    const { Types } = await import('mongoose');

    try {
        await connectDB();
        const userId = new Types.ObjectId(session.user.id);

        // Get user to access createdAt (join date)
        const user = await User.findById(userId).lean();
        if (!user) {
            return (
                <div className="text-red-600 dark:text-red-400">
                    User not found.
                </div>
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
                    lastActivityDate: { $max: '$createdAt' }
                }
            }
        ]);

        // Calculate activity streak
        let activityStreak = 0;

        if (stats.length > 0 && stats[0].lastActivityDate) {
            const experienceDates = await Experience.find(
                { userId: userId, isDeleted: { $ne: true } },
                { createdAt: 1 }
            )
                .sort({ createdAt: -1 })
                .lean();

            if (experienceDates.length > 0) {
                const today = new Date();
                today.setHours(0, 0, 0, 0);

                const uniqueDates = new Set<string>();
                experienceDates.forEach((exp: { createdAt: Date }) => {
                    const date = new Date(exp.createdAt);
                    date.setHours(0, 0, 0, 0);
                    uniqueDates.add(date.toISOString());
                });

                const sortedDates = Array.from(uniqueDates)
                    .map(d => new Date(d))
                    .sort((a, b) => b.getTime() - a.getTime());

                let checkDate = new Date(today);
                let streakCount = 0;

                for (const activityDate of sortedDates) {
                    const activityDateOnly = new Date(activityDate);
                    activityDateOnly.setHours(0, 0, 0, 0);

                    if (activityDateOnly.getTime() === checkDate.getTime()) {
                        streakCount++;
                        checkDate.setDate(checkDate.getDate() - 1);
                    } else if (activityDateOnly.getTime() < checkDate.getTime()) {
                        break;
                    }
                }

                activityStreak = streakCount;
            }
        }

        const statsData = {
            experiencesCount: stats.length > 0 ? stats[0].experiencesCount : 0,
            helpfulVotes: stats.length > 0 ? stats[0].totalHelpfulVotes : 0,
            joinDate: user.createdAt ? new Date(user.createdAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            }) : 'N/A',
            activityStreak: activityStreak
        };

        return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Experiences"
                    value={statsData.experiencesCount}
                    description="Shared so far"
                    icon={<LayoutDashboard className="w-5 h-5" />}
                />
                <StatCard
                    title="Helpful Votes"
                    value={statsData.helpfulVotes}
                    description="Total received"
                    icon={<ThumbsUp className="w-5 h-5" />}
                />
                <StatCard
                    title="Join Date"
                    value={statsData.joinDate}
                    description="Member since"
                    icon={<Calendar className="w-5 h-5" />}
                />
                <StatCard
                    title="Activity Streak"
                    value={`${statsData.activityStreak} days`}
                    description="Consecutive days"
                    icon={<TrendingUp className="w-5 h-5" />}
                />
            </div>
        );
    } catch (error) {
        console.error('Error fetching stats:', error);
        return (
            <div className="text-red-600 dark:text-red-400">
                Failed to load statistics. Please try again later.
            </div>
        );
    }
}

async function RecentExperiences() {
    const session = await auth();
    if (!session?.user?.id) return null;

    const { default: connectDB } = await import('@/lib/db');
    const { default: Experience } = await import('@/models/Experience');
    const { Types } = await import('mongoose');

    // We need to import Company model to register it for population
    const { default: Company } = await import('@/models/Company');

    try {
        await connectDB();
        const userId = new Types.ObjectId(session.user.id);

        const experiences = await Experience.find({
            userId,
            isDeleted: { $ne: true }
        })
            .sort({ createdAt: -1 })
            .limit(5)
            .populate('companyId', 'name logo')
            .lean();

        // Needs manual serialization if passing to client components, 
        // but here we are server-side rendering so it's okay except for the ObjectId
        const serializedExperiences = experiences.map(exp => ({
            ...exp,
            _id: exp._id.toString(),
            userId: exp.userId.toString(),
            companyId: {
                // @ts-ignore
                ...exp.companyId,
                // @ts-ignore
                _id: exp.companyId?._id?.toString()
            },
            createdAt: exp.createdAt
        }));

        if (serializedExperiences.length === 0) {
            return (
                <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 p-8 text-center">
                    <div className="mx-auto w-12 h-12 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center mb-4">
                        <LayoutDashboard className="w-6 h-6 text-zinc-400" />
                    </div>
                    <h3 className="text-zinc-900 dark:text-zinc-100 font-medium mb-1">No experiences yet</h3>
                    <p className="text-zinc-500 dark:text-zinc-400 text-sm mb-4">
                        Share your first onboarding experience to start tracking your journey.
                    </p>
                    <Link
                        href="/experiences/new"
                        className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-900 dark:bg-zinc-50 text-white dark:text-zinc-900 rounded-lg text-sm font-medium hover:opacity-90 transition"
                    >
                        <Plus className="w-4 h-4" />
                        Share Experience
                    </Link>
                </div>
            );
        }

        return (
            <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
                <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
                    {serializedExperiences.map((experience) => (
                        // @ts-ignore
                        <ExperienceRow key={experience._id} experience={experience} />
                    ))}
                </div>
            </div>
        );
    } catch (error) {
        console.error("Error fetching recent experiences:", error);
        return (
            <div className="p-4 text-red-500 text-sm">
                Failed to load recent experiences.
            </div>
        );
    }
}

export default async function DashboardPage() {
    const session = await auth();

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-black p-8 font-sans">
            <div className="max-w-7xl mx-auto">
                <header className="flex justify-between items-center mb-12">
                    <div>
                        <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">
                            Dashboard
                        </h1>
                        <p className="text-zinc-600 dark:text-zinc-400 mt-2">
                            Welcome back, {session?.user?.name || session?.user?.email}
                        </p>
                    </div>
                    <form
                        action={async () => {
                            "use server";
                            await signOut({ redirectTo: "/" });
                        }}
                    >
                        <button className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition">
                            Sign Out
                        </button>
                    </form>
                </header>

                <Suspense fallback={
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <StatCardSkeleton />
                        <StatCardSkeleton />
                        <StatCardSkeleton />
                        <StatCardSkeleton />
                    </div>
                }>
                    <UserStats />
                </Suspense>

                <div className="mt-8">
                    <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-50 mb-4">
                        Recent Experiences
                    </h2>
                    <Suspense fallback={
                        <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
                            <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
                                <ExperienceRowSkeleton />
                                <ExperienceRowSkeleton />
                                <ExperienceRowSkeleton />
                                <ExperienceRowSkeleton />
                                <ExperienceRowSkeleton />
                            </div>
                        </div>
                    }>
                        <RecentExperiences />
                    </Suspense>
                </div>
            </div>
        </div>
    );
}
