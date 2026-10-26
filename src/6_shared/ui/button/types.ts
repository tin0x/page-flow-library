export type ButtonStyleVariant = 'primary' | 'transparent' | 'dark';

export type ButtonProps = {
  className?: string;
  variant?: ButtonStyleVariant;
  children: React.ReactNode;
} & React.ComponentPropsWithoutRef<'button'>;
