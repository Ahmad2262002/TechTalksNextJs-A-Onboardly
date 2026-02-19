import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Experience from '@/models/Experience';
import User from '@/models/User';
import Company from '@/models/Company';

function last12WeeksLabels() {
  // Labels like "W1", "W2"... simple for UI
  const labels: { start: Date; key: string }[] = [];
  const now = new Date();
  // go back 11 weeks
  for (let i = 11; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(now.getDate() - i * 7);
    labels.push({ start: d, key: `W${12 - i}` });
  }
  return labels;
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const companyId = searchParams.get('companyId');
  const timePeriod = searchParams.get('timePeriod'); // "Week 1" | "Month 1" | "Month 3"

  await connectDB();

  // companies list for dropdown
  const companies = await Company.find({}, { name: 1 }).lean();
  const companyOptions = companies.map((c: any) => ({
    id: String(c._id),
    name: c.name,
  }));

  const experienceMatch: any = {};
  if (companyId && companyId !== 'all') experienceMatch.companyId = companyId;
  if (timePeriod && timePeriod !== 'all')
    experienceMatch.timePeriod = timePeriod;

  // --- Stats ---
  const totalExperiences = await Experience.countDocuments(experienceMatch);
  const totalUsers = await User.countDocuments(
    companyId && companyId !== 'all' ? { companyId } : {}
  );

  // avgHelpfulVotes is not in your Experience schema (based on what you showed earlier)
  const avgHelpfulVotes = 0;

  // most active company by number of experiences
  const mostActiveAgg = await Experience.aggregate([
    { $match: Object.keys(experienceMatch).length ? experienceMatch : {} },
    { $group: { _id: '$companyId', count: { $sum: 1 } } },
    { $sort: { count: -1 } },
    { $limit: 1 },
    {
      $lookup: {
        from: 'companies',
        localField: '_id',
        foreignField: '_id',
        as: 'company',
      },
    },
    { $unwind: { path: '$company', preserveNullAndEmptyArrays: true } },
    { $project: { id: '$_id', name: '$company.name', count: 1 } },
  ]);

  const mostActiveCompany =
    mostActiveAgg.length > 0
      ? {
          id: String(mostActiveAgg[0].id),
          name: mostActiveAgg[0].name ?? 'Unknown',
          count: mostActiveAgg[0].count,
        }
      : null;

  // --- Pie: type distribution ---
  const typeAgg = await Experience.aggregate([
    { $match: Object.keys(experienceMatch).length ? experienceMatch : {} },
    { $group: { _id: '$type', value: { $sum: 1 } } },
    { $project: { _id: 0, name: '$_id', value: 1 } },
  ]);

  // --- Bar: timePeriod distribution ---
  const timeAgg = await Experience.aggregate([
    { $match: Object.keys(experienceMatch).length ? experienceMatch : {} },
    { $group: { _id: '$timePeriod', value: { $sum: 1 } } },
    { $project: { _id: 0, name: '$_id', value: 1 } },
  ]);

  // --- Line: weekly trends over 12 weeks (simple JS bucketing) ---
  const weeks = last12WeeksLabels();
  const start = weeks[0].start;
  const recent = await Experience.find(
    {
      ...experienceMatch,
      createdAt: { $gte: start },
    },
    { createdAt: 1 }
  ).lean();

  const buckets = weeks.map((w) => ({ week: w.key, value: 0 }));

  for (const e of recent as any[]) {
    const created = new Date(e.createdAt);
    // find which week bucket it belongs to (closest prior label)
    for (let i = weeks.length - 1; i >= 0; i--) {
      if (created >= weeks[i].start) {
        buckets[i].value += 1;
        break;
      }
    }
  }

  return NextResponse.json({
    stats: { totalExperiences, totalUsers, avgHelpfulVotes, mostActiveCompany },
    typeDistribution: typeAgg,
    timeframeDistribution: timeAgg,
    weeklyTrends: buckets,
    companies: companyOptions,
  });
}
