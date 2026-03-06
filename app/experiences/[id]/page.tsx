import { auth } from '@/auth';
import UpvoteButton from '@/components/experiences/UpvoteButton';
import connectDB from '@/lib/db';
import Experience from '@/models/Experience';
import Company from '@/models/Company';
import { notFound } from 'next/navigation';
import { formatDistanceToNow } from 'date-fns';
import { ThumbsUp, Calendar, Building2, Tag, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Types } from 'mongoose';

// Map types to distinct UI colors
const typeColors: Record<string, string> = {
    Struggle: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 border-red-200 dark:border-red-800/50",
    Warning: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800/50",
    Tip: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 border-green-200 dark:border-green-800/50",
    "Expectation vs Reality": "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 border-blue-200 dark:border-blue-800/50",
};

export default async function ExperiencePage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const session = await auth();
    const resolvedParams = await params;

    if (!session?.user) {
        return (
            <div className="min-h-screen bg-zinc-50 dark:bg-black p-8 flex items-center justify-center font-sans">
                <div className="text-center">
                    <h2 className="text-2xl font-bold mb-4 text-zinc-900 dark:text-white">Sign-in Required</h2>
                    <p className="text-zinc-600 dark:text-zinc-400 mb-6">You must be logged in to view detailed experiences.</p>
                    <Link href="/auth/signin" className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                        Sign In
                    </Link>
                </div>
            </div>
        );
    }

    let experience = null;

    try {
        await connectDB();

        // Ensure Company model is registered (handled by import)

        if (!Types.ObjectId.isValid(resolvedParams.id)) {
            notFound();
        }

        const expDoc = await Experience.findOne({
            _id: resolvedParams.id,
            isDeleted: { $ne: true }
        }).populate('companyId', 'name logoUrl domain').lean();

        if (!expDoc) {
            notFound();
        }

        // Serialize the document for the client
        experience = {
            ...expDoc,
            _id: expDoc._id.toString(),
            userId: expDoc.userId?.toString(),
            // @ts-ignore
            companyId: expDoc.companyId ? {
                // @ts-ignore
                ...expDoc.companyId,
                // @ts-ignore
                _id: expDoc.companyId._id.toString()
            } : null,
            createdAt: expDoc.createdAt
        };
    } catch (error) {
        console.error("Error fetching experience:", error);
        return <div className="p-8 text-center text-red-500">Failed to load experience details.</div>;
    }

    if (!experience) {
        notFound();
    }

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-black py-8 px-4 font-sans">
            <div className="max-w-3xl mx-auto">
                <Link
                    href="/dashboard"
                    className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors mb-8"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Dashboard
                </Link>

                <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-zinc-200 dark:border-zinc-800 overflow-hidden">
                    {/* Header Section */}
                    <div className="p-8 border-b border-zinc-100 dark:border-zinc-800/60">
                        <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                            <h1 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-zinc-50 leading-tight">
                                {experience.title}
                            </h1>
                            <span
                                className={`px-3 py-1 rounded-full text-xs font-semibold border ${typeColors[experience.type] || "bg-zinc-100 text-zinc-700 border-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:border-zinc-700"}`}
                            >
                                {experience.type}
                            </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-6 text-sm text-zinc-500 dark:text-zinc-400">
                            <div className="flex items-center gap-2">
                                <Building2 className="w-4 h-4" />
                                {/* @ts-ignore */}
                                <span className="font-medium text-zinc-700 dark:text-zinc-300">{experience.companyId?.name || 'Unknown Company'}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Calendar className="w-4 h-4" />
                                <span>{experience.timePeriod}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span>Posted {formatDistanceToNow(new Date(experience.createdAt), { addSuffix: true })}</span>
                            </div>
                        </div>
                    </div>

                    {/* Content Section */}
                    <div className="p-8 prose prose-zinc dark:prose-invert max-w-none">
                        <div className="bg-zinc-50 dark:bg-zinc-800/50 rounded-xl p-6 mb-8 border border-zinc-100 dark:border-zinc-800">
                            <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mt-0 mb-3">The Experience</h3>
                            <p className="text-zinc-700 dark:text-zinc-300 whitespace-pre-wrap leading-relaxed m-0">
                                {experience.content}
                            </p>
                        </div>

                        {experience.type === 'Expectation vs Reality' && experience.expectation && (
                            <div className="bg-blue-50 dark:bg-blue-900/10 rounded-xl p-6 mb-8 border border-blue-100 dark:border-blue-900/30">
                                <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mt-0 mb-3">The Expectation</h3>
                                <p className="text-blue-800 dark:text-blue-200/80 whitespace-pre-wrap leading-relaxed m-0">
                                    {experience.expectation}
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Footer / Interaction Section */}
                    <div className="p-8 bg-zinc-50 dark:bg-zinc-800/30 border-t border-zinc-100 dark:border-zinc-800/60 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                        <div className="flex flex-wrap gap-2">
                            {/* @ts-ignore */}
                            {experience.tags?.map((tag: string, i: number) => (
                                <span key={i} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-xs font-medium text-zinc-600 dark:text-zinc-400">
                                    <Tag className="w-3 h-3" />
                                    {tag}
                                </span>
                            ))}
                        </div>

                        <UpvoteButton experienceId={experience._id} initialCount={experience.helpfulCount || 0} />
                    </div>
                </div>
            </div>
        </div>
    );
}
