import React from 'react';
import { ThumbsUp } from 'lucide-react';

interface HelpfulCountProps {
  count: number;
}

export function HelpfulCount({ count }: HelpfulCountProps) {
  return (
    <div className="flex items-center gap-1 text-sm text-gray-500">
      <ThumbsUp className="w-4 h-4" />
      <span className="font-medium">{count}</span>
      <span>helpful</span>
    </div>
  );
}