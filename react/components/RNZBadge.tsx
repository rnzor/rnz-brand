import React from 'react';
import RNZBadge from '../../brand/badge/powered-by-rnz.svg';

export interface RNZBadgeProps {
  width?: string | number;
  height?: string | number;
  className?: string;
  alt?: string;
}

export const RNZBadgeComponent: React.FC<RNZBadgeProps> = ({
  width = 'auto',
  height = 'auto',
  className = '',
  alt = 'Powered by RNZ',
}) => {
  return (
    <img
      src={RNZBadge}
      alt={alt}
      width={width}
      height={height}
      className={className}
    />
  );
};

export default RNZBadgeComponent;
