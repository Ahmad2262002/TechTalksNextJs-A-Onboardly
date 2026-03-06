import { ThumbsUp } from "lucide-react";
import Link from "next/link";
import { formatDistanceToNow } from "date-fns";

interface ExperienceRowProps {
    experience: {
        _id: string;
        title: string;
        companyId: {
            name: string;
            logo?: string;
        };
        type: string;
        helpfulCount: number;
        createdAt: Date | string;
    };
}

export default function ExperienceRow({ experience }: ExperienceRowProps) {
    const typeColors: Record<string, string> = {
        Struggle: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
        Warning:
            "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
        Tip: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
        "Expectation vs Reality":
            "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
    };

    return (
        <Link
            href={`/experiences/${experience._id}`}
            className="flex items-center justify-between p-4 border-b border-zinc-200 dark:border-zinc-800 last:border-0 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors rounded-lg group"
        >
            <div className="flex-1 min-w-0 pr-4">
                <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {experience.title}
                    </h3>
                    <span
                        className={`text-xs px-2 py-0.5 rounded-full font-medium ${typeColors[experience.type] ||
                            "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
                            }`}
                    >
                        {experience.type}
                    </span>
                </div>
                <div className="flex items-center text-xs text-zinc-500 dark:text-zinc-400 gap-2">
                    <span className="font-medium text-zinc-700 dark:text-zinc-300">
                        {experience.companyId?.name || "Unknown Company"}
                    </span>
                    <span>•</span>
                    <span>
                        {formatDistanceToNow(new Date(experience.createdAt), {
                            addSuffix: true,
                        })}
                    </span>
                </div>
            </div>

            <div className="flex items-center gap-1 text-zinc-500 dark:text-zinc-400 text-sm group-hover:text-zinc-900 dark:group-hover:text-zinc-200 transition-colors">
                <ThumbsUp className="w-4 h-4" />
                <span>{experience.helpfulCount}</span>
            </div>
        </Link>
    );
}
