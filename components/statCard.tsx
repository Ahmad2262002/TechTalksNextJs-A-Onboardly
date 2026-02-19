export default function StatCard({
  title,
  value,
  subtitle,
}: {
  title: string;
  value: string | number;
  subtitle?: string;
}) {
  return (
    <div className="rounded-2xl border bg-white p-5 shadow-sm dark:bg-neutral-900 dark:border-neutral-800">
      <p className="text-sm text-gray-600 dark:text-neutral-400">{title}</p>
      <div className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
        {value}
      </div>
      {subtitle ? (
        <p className="mt-2 text-xs text-gray-500 dark:text-neutral-500">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
