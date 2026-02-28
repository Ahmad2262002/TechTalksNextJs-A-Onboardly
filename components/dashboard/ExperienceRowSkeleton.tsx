export default function ExperienceRowSkeleton() {
    return (
        <div className="flex items-center justify-between p-4 border-b border-zinc-200 dark:border-zinc-800 last:border-0">
            <div className="flex-1 min-w-0 pr-4">
                <div className="flex items-center gap-2 mb-2">
                    {/* Title skeleton */}
                    <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded w-1/3 animate-pulse" />
                    {/* Badge skeleton */}
                    <div className="h-4 w-16 bg-zinc-200 dark:bg-zinc-800 rounded-full animate-pulse" />
                </div>
                <div className="flex items-center gap-2">
                    {/* Company name skeleton */}
                    <div className="h-3 w-24 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
                    <div className="text-zinc-300 dark:text-zinc-700">•</div>
                    {/* Date skeleton */}
                    <div className="h-3 w-20 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
                </div>
            </div>

            {/* Helpful count skeleton */}
            <div className="flex items-center gap-1">
                <div className="w-4 h-4 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
                <div className="w-4 h-4 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
            </div>
        </div>
    );
}
