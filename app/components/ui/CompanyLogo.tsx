import React from 'react';
import Image from 'next/image';

interface CompanyLogoProps {
  logoUrl?: string | null;
  companyName: string;
  size?: number;
}

export function CompanyLogo({ logoUrl, companyName, size = 40 }: CompanyLogoProps) {
  const [imageError, setImageError] = React.useState(false);

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const initials = getInitials(companyName);

  // Show initials if no logo URL or image failed to load
  if (!logoUrl || imageError) {
    return (
      <div
        className="flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg text-white font-semibold"
        style={{ width: size, height: size, fontSize: size * 0.4 }}
      >
        {initials}
      </div>
    );
  }

  return (
    <div
      className="relative rounded-lg overflow-hidden border border-gray-200 bg-gray-50"
      style={{ width: size=40, height: size }}
    >
      <Image
        src={logoUrl}
        alt={`${companyName} logo`}
        width={size}
        height={size}
        className="object-contain p-1"
        onError={() => setImageError(true)}
        unoptimized
      />
    </div>
  );
}