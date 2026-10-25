export type ImageProps = {
  type: 'avatar' | 'product';
  src: string;
  className: string;
  alt: string;
} & React.ComponentPropsWithoutRef<'img'>;
