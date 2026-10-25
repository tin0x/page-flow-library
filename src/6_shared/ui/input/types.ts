export type InputProps = {
  isPassword?: boolean;
  isSearch?: boolean;
  handle?: () => void;
  classNameInput?: string;
} & React.ComponentPropsWithRef<'input'>;
