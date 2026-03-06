import Link from 'next/link';

interface StatCardProps {
  title: string;
  value: string | number;
  description?: string;
  icon?: React.ReactNode;
  href?: string;
}

export default function StatCard({ title, value, description, icon, href }: StatCardProps) {
  const content = (
    <div className={`bg-white dark:bg-zinc-900 p-6 rounded-xl shadow border border-zinc-200 dark:border-zinc-800 transition-all ${href ? 'hover:shadow-lg hover:border-zinc-300 dark:hover:border-zinc-700 cursor-pointer' : ''}`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className="text-sm font-medium text-zinc-600 dark:text-zinc-400 mb-1">
            {title}
          </h3>
          <p className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 mb-2">
            {value}
          </p>
          {description && (
            <p className="text-sm text-zinc-500 dark:text-zinc-500">
              {description}
            </p>
          )}
        </div>
        {icon && (
          <div className="ml-4 text-zinc-400 dark:text-zinc-500">
            {icon}
          </div>
        )}
      </div>
    </div>
  );

  if (href) {
    return <Link href={href} className="block">{content}</Link>;
  }

  return content;
}

