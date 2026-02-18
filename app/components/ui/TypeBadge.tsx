import React from 'react';

interface TypeBadgeProps {
  type: 'Struggle' | 'Warning' | 'Tip' | 'Expectation vs Reality';
}

const getTypeColors = (type: TypeBadgeProps['type']) => {
  const colorMap = {
    "Struggle": {
      bg: "bg-red-100",
      text: "text-red-800",
      border: "border-red-200"
    },
    "Warning": {
      bg: "bg-orange-100",
      text: "text-orange-800",
      border: "border-orange-200"
    },
    "Tip": {
      bg: "bg-green-100",
      text: "text-green-800",
      border: "border-green-200"
    },
    "Expectation vs Reality": {
      bg: "bg-purple-100",
      text: "text-purple-800",
      border: "border-purple-200"
    }
  };

  return colorMap[type] || {
    bg: "bg-gray-100",
    text: "text-gray-800",
    border: "border-gray-200"
  };
};

export function TypeBadge({ type }: TypeBadgeProps) {
  const colors = getTypeColors(type);

  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${colors.bg} ${colors.text} ${colors.border}`}
    >
      {type}
    </span>
  );
}