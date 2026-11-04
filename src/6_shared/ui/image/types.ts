export type ImageProps = {
  type: 'avatar' | 'product';
  src: string;
  className: string;
} & React.ComponentPropsWithoutRef<'img'>;
