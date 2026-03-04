import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';

const skeletonVariants = cva(
  'animate-pulse bg-gray-200 dark:bg-gray-700 overflow-hidden',
  {
    variants: {
      variant: {
        rectangular: 'rounded-md',
        circular: 'rounded-full',
        text: 'rounded-md',
      },
      widthVariant: {
        full: 'w-full',
        '3/4': 'w-3/4',
        '1/2': 'w-1/2',
        '1/4': 'w-1/4',
        auto: 'w-auto',
      },
      heightVariant: {
        xs: 'h-4',
        sm: 'h-8',
        md: 'h-12',
        lg: 'h-16',
        xl: 'h-24',
        '2xl': 'h-32',
        auto: 'h-auto',
      },
    },
    defaultVariants: {
      variant: 'rectangular',
      widthVariant: 'full',
      heightVariant: 'md',
    },
  }
);

export interface SkeletonProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'width' | 'height'>,
    Omit<VariantProps<typeof skeletonVariants>, 'widthVariant' | 'heightVariant'> {
  width?: 'full' | '3/4' | '1/2' | '1/4' | 'auto' | string | number;
  height?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'auto' | string | number;
  circle?: boolean;
}

export const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(
  (
    {
      className = '',
      variant,
      width,
      height,
      circle,
      style,
      ...props
    },
    ref
  ) => {
    const finalVariant = circle ? 'circular' : variant;

    const widthOptions = ['full', '3/4', '1/2', '1/4', 'auto'];
    const heightOptions = ['xs', 'sm', 'md', 'lg', 'xl', '2xl', 'auto'];

    const isWidthVariant =
      typeof width === 'string' && widthOptions.includes(width);

    const isHeightVariant =
      typeof height === 'string' && heightOptions.includes(height);

    const customStyles: React.CSSProperties = {
      ...style,
      ...(typeof width === 'number' && { width: `${width}px` }),
      ...(typeof width === 'string' && !isWidthVariant && { width }),
      ...(typeof height === 'number' && { height: `${height}px` }),
      ...(typeof height === 'string' && !isHeightVariant && { height }),
    };

    // Ensure circle stays perfectly round
    const circleClasses =
      circle && !height && !isHeightVariant ? 'aspect-square' : '';

    return (
      <div
        ref={ref}
        className={skeletonVariants({
          variant: finalVariant,
          widthVariant: isWidthVariant ? (width as any) : undefined,
          heightVariant: isHeightVariant ? (height as any) : undefined,
          className: `${circleClasses} ${className}`,
        })}
        style={customStyles}
        {...props}
      />
    );
  }
);

Skeleton.displayName = 'Skeleton';

// Preset Patterns

export const SkeletonText: React.FC<{
  lines?: number;
  className?: string;
}> = ({ lines = 3, className = '' }) => {
  return (
    <div className={`space-y-2 ${className}`}>
      {Array.from({ length: lines }).map((_, index) => (
        <Skeleton
          key={index}
          variant="text"
          height="xs"
          width={index === lines - 1 ? '3/4' : 'full'}
        />
      ))}
    </div>
  );
};


export const SkeletonCard: React.FC<{ className?: string }> = ({
  className = '',
}) => {
  return (
    <div className={`space-y-4 ${className}`}>
      <Skeleton height="xl" />
      <div className="space-y-2">
        <Skeleton variant="text" height="xs" width="3/4" />
        <Skeleton variant="text" height="xs" width="full" />
        <Skeleton variant="text" height="xs" width="1/2" />
      </div>
    </div>
  );
};


export const SkeletonAvatar: React.FC<{
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}> = ({ size = 'md', className = '' }) => {
  const sizeMap = {
    sm: 32,
    md: 48,
    lg: 64,
  };

  const pixelSize = sizeMap[size];

  return (
    <Skeleton
      circle
      width={pixelSize}
      height={pixelSize}
      className={className}
    />
  );
};

export default Skeleton;
