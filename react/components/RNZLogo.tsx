import React from 'react';
import RNZLogoBlack from '../../brand/logo/rnz-black.svg';
import RNZLogoWhite from '../../brand/logo/rnz-white.svg';
import RNZLogoCurrent from '../../brand/logo/rnz-current.svg';

export type RNZLogoVariant = 'black' | 'white' | 'current';

export interface RNZLogoProps {
  variant?: RNZLogoVariant;
  width?: string | number;
  height?: string | number;
  className?: string;
  alt?: string;
}

const variantMap = {
  black: RNZLogoBlack,
  white: RNZLogoWhite,
  current: RNZLogoCurrent,
};

export const RNZLogo: React.FC<RNZLogoProps> = ({
  variant = 'black',
  width = 'auto',
  height = 'auto',
  className = '',
  alt = 'RNZ Logo',
}) => {
  const LogoComponent = variantMap[variant];

  return (
    <img
      src={LogoComponent}
      alt={alt}
      width={width}
      height={height}
      className={className}
    />
  );
};

export default RNZLogo;
