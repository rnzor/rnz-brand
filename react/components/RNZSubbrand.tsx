import React from 'react';

export type RNZSubbrandName = 'ai' | 'commerce' | 'infra' | 'labs' | 'web';

export interface RNZSubbrandProps {
  name: RNZSubbrandName;
  variant?: 'black' | 'white' | 'current';
  width?: string | number;
  height?: string | number;
  className?: string;
  alt?: string;
}

const subbrandFiles: Record<RNZSubbrandName, { black: string; white: string; current: string }> = {
  ai: {
    black: require('../../brand/subbrands/rnz-ai.svg'),
    white: require('../../brand/subbrands/rnz-ai.svg'),
    current: require('../../brand/subbrands/rnz-ai.svg'),
  },
  commerce: {
    black: require('../../brand/subbrands/rnz-commerce.svg'),
    white: require('../../brand/subbrands/rnz-commerce.svg'),
    current: require('../../brand/subbrands/rnz-commerce.svg'),
  },
  infra: {
    black: require('../../brand/subbrands/rnz-infra.svg'),
    white: require('../../brand/subbrands/rnz-infra.svg'),
    current: require('../../brand/subbrands/rnz-infra.svg'),
  },
  labs: {
    black: require('../../brand/subbrands/rnz-labs.svg'),
    white: require('../../brand/subbrands/rnz-labs.svg'),
    current: require('../../brand/subbrands/rnz-labs.svg'),
  },
  web: {
    black: require('../../brand/subbrands/rnz-web.svg'),
    white: require('../../brand/subbrands/rnz-web.svg'),
    current: require('../../brand/subbrands/rnz-web.svg'),
  },
};

export const RNZSubbrand: React.FC<RNZSubbrandProps> = ({
  name,
  variant = 'black',
  width = 'auto',
  height = 'auto',
  className = '',
  alt = `RNZ ${name}`,
}) => {
  const subbrand = subbrandFiles[name];

  return (
    <img
      src={subbrand[variant]}
      alt={alt}
      width={width}
      height={height}
      className={className}
    />
  );
};

export default RNZSubbrand;
