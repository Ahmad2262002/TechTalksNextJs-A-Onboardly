

import React from 'react';

type ShadowVariant = 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';

interface CardProps {
  children?: React.ReactNode;
  className?: string;
  shadow?: ShadowVariant;
}

interface CardSectionProps {
  children?: React.ReactNode;
  className?: string;
}

const shadowClasses: Record<ShadowVariant, string> = {
  none: '',
  sm: 'shadow-sm',
  md: 'shadow-md',
  lg: 'shadow-lg',
  xl: 'shadow-xl',
  '2xl': 'shadow-2xl',
};

const Card: React.FC<CardProps> & {
  Header: React.FC<CardSectionProps>;
  Body: React.FC<CardSectionProps>;
  Footer: React.FC<CardSectionProps>;
} = ({ children, className = '', shadow = 'md' }) => {
  return (
    <div
      className={`bg-white rounded-lg border border-gray-200 ${shadowClasses[shadow]} ${className}`}
    >
      {children}
    </div>
  );
};

const CardHeader: React.FC<CardSectionProps> = ({ children, className = '' }) => {
  return (
    <div className={`px-6 py-4 border-b border-gray-200 ${className}`}>
      {children}
    </div>
  );
};

const CardBody: React.FC<CardSectionProps> = ({ children, className = '' }) => {
  return (
    <div className={`px-6 py-4 ${className}`}>
      {children}
    </div>
  );
};

const CardFooter: React.FC<CardSectionProps> = ({ children, className = '' }) => {
  return (
    <div className={`px-6 py-4 border-t border-gray-200 ${className}`}>
      {children}
    </div>
  );
};

Card.Header = CardHeader;
Card.Body = CardBody;
Card.Footer = CardFooter;

export default Card;