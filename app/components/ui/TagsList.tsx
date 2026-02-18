import React from 'react';

interface TagsListProps {
  tags: string[];
  maxTags?: number;
}

export function TagsList({ tags, maxTags = 3 }: TagsListProps) {
  if (!tags || tags.length === 0) return null;

  const visibleTags = tags.slice(0, maxTags);
  const remainingCount = tags.length - maxTags;

  return (
    <div className="flex flex-wrap gap-2">
      {visibleTags.map((tag, index) => (
        <span
          key={index}
          className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-700 border border-gray-200 hover:bg-gray-200 transition-colors cursor-default"
        >
          {tag}
        </span>
      ))}

      {remainingCount > 0 && (
        <span
          className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-gray-200 text-gray-600 border border-gray-300 cursor-default"
          title={tags.slice(maxTags).join(', ')}
        >
          +{remainingCount} more
        </span>
      )}
    </div>
  );
}