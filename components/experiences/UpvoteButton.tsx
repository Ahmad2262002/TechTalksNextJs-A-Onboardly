'use client';

import { useState } from 'react';
import { ThumbsUp } from 'lucide-react';

interface UpvoteButtonProps {
    experienceId: string;
    initialCount: number;
}

export default function UpvoteButton({ experienceId, initialCount }: UpvoteButtonProps) {
    const [count, setCount] = useState(initialCount);
    const [hasVoted, setHasVoted] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleUpvote = async () => {
        if (hasVoted || loading) return;
        setLoading(true);

        try {
            const res = await fetch(`/api/experience/${experienceId}/helpful`, {
                method: 'POST',
            });

            if (res.ok) {
                const data = await res.json();
                setCount(data.helpfulCount);
                setHasVoted(true);
            } else {
                alert("You must be signed in to upvote experiences.");
            }
        } catch (error) {
            console.error('Failed to upvote:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <button
            onClick={handleUpvote}
            disabled={hasVoted || loading}
            className={`inline-flex items-center justify-center gap-2 px-6 py-2.5 border rounded-xl text-sm font-semibold transition-all shadow-sm
                ${hasVoted
                    ? 'bg-blue-50 dark:bg-blue-900/30 border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-400 cursor-default'
                    : 'bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-700 hover:border-zinc-300 dark:hover:border-zinc-600 disabled:opacity-50'
                }`}
        >
            <ThumbsUp className={`w-4 h-4 ${hasVoted ? 'fill-current' : ''}`} />
            {hasVoted ? 'Helpful' : 'Helpful'} ({count})
        </button>
    );
}
