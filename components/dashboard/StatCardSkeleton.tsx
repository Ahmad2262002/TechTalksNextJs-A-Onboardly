export default function StatCardSkeleton() {
  return (
    <div className="bg-white dark:bg-zinc-900 p-6 rounded-xl shadow border border-zinc-200 dark:border-zinc-800 animate-pulse">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded w-24 mb-3"></div>
          <div className="h-8 bg-zinc-200 dark:bg-zinc-800 rounded w-16 mb-2"></div>
          <div className="h-3 bg-zinc-200 dark:bg-zinc-800 rounded w-32"></div>
        </div>
        <div className="ml-4">
          <div className="h-8 w-8 bg-zinc-200 dark:bg-zinc-800 rounded"></div>
        </div>
      </div>
    </div>
  );
}

