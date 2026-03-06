'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import type { InsightsResponse, TimePeriod } from '@/lib/types/insights';
import StatCard from '@/components/statCard';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Line,
} from 'recharts';

const TIME_OPTIONS: Array<{ label: string; value: 'all' | TimePeriod }> = [
  { label: 'All', value: 'all' },
  { label: 'Week 1', value: 'Week 1' },
  { label: 'Month 1', value: 'Month 1' },
  { label: 'Month 3', value: 'Month 3' },
];

export default function InsightsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const companyId = searchParams.get('companyId') ?? 'all';
  const timePeriod = (searchParams.get('timePeriod') ?? 'all') as
    | 'all'
    | TimePeriod;

  const [data, setData] = useState<InsightsResponse | null>(null);
  const [loading, setLoading] = useState(true);

  const query = useMemo(() => {
    const sp = new URLSearchParams();
    if (companyId) sp.set('companyId', companyId);
    if (timePeriod) sp.set('timePeriod', timePeriod);
    return sp.toString();
  }, [companyId, timePeriod]);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      try {
        const res = await fetch(`/api/insights?${query}`, {
          cache: 'no-store',
        });
        const json = (await res.json()) as InsightsResponse;
        if (!cancelled) setData(json);
      } catch (e) {
        console.error(e);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [query]);

  function setParam(key: string, value: string) {
    const sp = new URLSearchParams(searchParams.toString());
    sp.set(key, value);
    router.replace(`/insights?${sp.toString()}`);
  }

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-black">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors mb-6"
        >
          &larr; Back to Dashboard
        </Link>
        <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
              Insights Dashboard
            </h1>
            <p className="mt-2 text-gray-600 dark:text-neutral-400">
              High-level stats and trends from newcomer experiences.
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-col gap-2 sm:flex-row sm:gap-3">
            <select
              className="rounded-xl border bg-white px-3 py-2 text-sm dark:bg-neutral-900 dark:border-neutral-800 dark:text-white"
              value={companyId}
              onChange={(e) => setParam('companyId', e.target.value)}
            >
              <option value="all">All companies</option>
              {data?.companies?.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>

            <select
              className="rounded-xl border bg-white px-3 py-2 text-sm dark:bg-neutral-900 dark:border-neutral-800 dark:text-white"
              value={timePeriod}
              onChange={(e) => setParam('timePeriod', e.target.value)}
            >
              {TIME_OPTIONS.map((t) => (
                <option key={t.label} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>
        </header>

        {loading || !data ? (
          <div className="text-gray-600 dark:text-neutral-400">
            Loading insights…
          </div>
        ) : (
          <>
            {/* Stats cards */}
            <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <StatCard
                title="Total Experiences"
                value={data.stats.totalExperiences}
              />
              <StatCard title="Total Users" value={data.stats.totalUsers} />
              <StatCard
                title="Avg Helpful Votes"
                value={data.stats.avgHelpfulVotes}
                subtitle="Placeholder (not in schema yet)"
              />
              <StatCard
                title="Most Active Company"
                value={
                  data.stats.mostActiveCompany
                    ? data.stats.mostActiveCompany.name
                    : '—'
                }
                subtitle={
                  data.stats.mostActiveCompany
                    ? `${data.stats.mostActiveCompany.count} experiences`
                    : 'No data'
                }
              />
            </section>

            {/* Charts */}
            <section className="mt-8 grid gap-6 lg:grid-cols-2">
              {/* Pie */}
              <div className="rounded-2xl border bg-white p-5 shadow-sm dark:bg-neutral-900 dark:border-neutral-800">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Type distribution
                </h2>
                <p className="mt-1 text-sm text-gray-600 dark:text-neutral-400">
                  Tips, warnings, struggles, expectation vs reality.
                </p>
                <div className="mt-4 h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={data.typeDistribution}
                        dataKey="value"
                        nameKey="name"
                        outerRadius={90}
                        label
                      />
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Bar */}
              <div className="rounded-2xl border bg-white p-5 shadow-sm dark:bg-neutral-900 dark:border-neutral-800">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Timeframe distribution
                </h2>
                <p className="mt-1 text-sm text-gray-600 dark:text-neutral-400">
                  Count of experiences by time period.
                </p>
                <div className="mt-4 h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data.timeframeDistribution}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis allowDecimals={false} />
                      <Tooltip />
                      <Bar dataKey="value" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Line */}
              <div className="rounded-2xl border bg-white p-5 shadow-sm dark:bg-neutral-900 dark:border-neutral-800 lg:col-span-2">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Weekly trend (last 12 weeks)
                </h2>
                <p className="mt-1 text-sm text-gray-600 dark:text-neutral-400">
                  How many experiences were created each week.
                </p>
                <div className="mt-4 h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data.weeklyTrends}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="week" />
                      <YAxis allowDecimals={false} />
                      <Tooltip />
                      <Line type="monotone" dataKey="value" dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </section>
          </>
        )}
      </div>
    </main>
  );
}
