declare module '*.svg?react' {
  import React from 'react';
  const SVG: React.FC<React.ComponentProps<'svg'>>;
  export default SVG;
}
