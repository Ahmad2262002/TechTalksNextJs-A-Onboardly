export type ExperienceType =
  | 'Tip'
  | 'Warning'
  | 'Struggle'
  | 'Expectation vs Reality';
export type TimePeriod = 'Week 1' | 'Month 1' | 'Month 3';

export type CompanyOption = { id: string; name: string };

export type StatSummary = {
  totalExperiences: number;
  totalUsers: number;
  avgHelpfulVotes: number; // placeholder if not in schema yet
  mostActiveCompany: { id: string; name: string; count: number } | null;
};

export type DistributionItem = { name: string; value: number };

export type WeeklyTrendItem = { week: string; value: number };

export type InsightsResponse = {
  stats: StatSummary;
  typeDistribution: DistributionItem[];
  timeframeDistribution: DistributionItem[];
  weeklyTrends: WeeklyTrendItem[];
  companies: CompanyOption[];
};
