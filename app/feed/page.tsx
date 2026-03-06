import { auth } from '@/auth';
import connectDB from '@/lib/db';
import Experience from '@/models/Experience';
import Company from '@/models/Company';
import ExperienceRow from '@/components/dashboard/ExperienceRow';
import { LayoutDashboard } from 'lucide-react';
import Link from 'next/link';
import { Plus } from 'lucide-react';

const EXPERIENCE_TYPES = ['All', 'Struggle', 'Warning', 'Tip', 'Expectation vs Reality'];

export default async function FeedPage({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
    const session = await auth();
    const resolvedParams = await searchParams;
    const filterType = typeof resolvedParams.type === 'string' ? resolvedParams.type : 'All';

    await connectDB();
    // Ensure Company model is registered (just importing handles it, no need to init indices)

    // Build query based on category filter
    const query: any = { isDeleted: { $ne: true } };
    if (filterType !== 'All') {
        query.type = filterType;
    }

    // Fetch experiences based on query, sorted newest first
    const experiences = await Experience.find(query)
        .sort({ createdAt: -1 })
        .populate('companyId', 'name logoUrl')
        .lean();

    // Serialize
    const serializedExperiences = experiences.map(exp => ({
        ...exp,
        _id: exp._id.toString(),
        userId: exp.userId?.toString(),
        // @ts-ignore
        companyId: exp.companyId ? {
            // @ts-ignore
            ...exp.companyId,
            // @ts-ignore
            _id: exp.companyId._id.toString()
        } : null,
        createdAt: exp.createdAt
    }));


    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-black p-8 font-sans">
            <div className="max-w-4xl mx-auto">
                <Link
                    href="/dashboard"
                    className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors mb-6"
                >
                    &larr; Back to Dashboard
                </Link>
                <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                    <div>
                        <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">
                            Community Feed
                        </h1>
                        <p className="text-zinc-600 dark:text-zinc-400 mt-2">
                            Explore experiences and insights from everyone on Onboardly.
                        </p>
                    </div>
                    {session?.user && (
                        <Link
                            href="/share"
                            className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-900 dark:bg-zinc-50 text-white dark:text-zinc-900 rounded-lg text-sm font-medium hover:opacity-90 transition shadow-sm shrink-0"
                        >
                            <Plus className="w-4 h-4" />
                            Share Experience
                        </Link>
                    )}
                </header>

                <div className="flex flex-wrap gap-2 mb-8">
                    {EXPERIENCE_TYPES.map(t => (
                        <Link
                            key={t}
                            href={`/feed${t !== 'All' ? `?type=${encodeURIComponent(t)}` : ''}`}
                            className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${filterType === t
                                    ? 'bg-zinc-900 border-zinc-900 text-white dark:bg-white dark:border-white dark:text-zinc-900 shadow-sm'
                                    : 'bg-white border-zinc-200 text-zinc-600 hover:border-zinc-300 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-700'
                                }`}
                        >
                            {t}
                        </Link>
                    ))}
                </div>

                {serializedExperiences.length === 0 ? (
                    <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-12 text-center shadow-sm">
                        <div className="mx-auto w-12 h-12 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center mb-4">
                            <LayoutDashboard className="w-6 h-6 text-zinc-400" />
                        </div>
                        <h3 className="text-zinc-900 dark:text-zinc-100 font-medium mb-1">No experiences yet</h3>
                        <p className="text-zinc-500 dark:text-zinc-400 text-sm mb-6 max-w-sm mx-auto">
                            The community is just getting started. Be the first to share your onboarding experience!
                        </p>
                        {session?.user && (
                            <Link
                                href="/share"
                                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition"
                            >
                                <Plus className="w-4 h-4" />
                                Share Your First Experience
                            </Link>
                        )}
                    </div>
                ) : (
                    <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden shadow-sm">
                        <div className="divide-y divide-zinc-200 dark:divide-zinc-800 flex flex-col">
                            {serializedExperiences.map((experience) => (
                                // @ts-ignore
                                <ExperienceRow key={experience._id} experience={experience} />
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
