export type InputProps = {
  isPassword?: boolean;
  isSearch?: boolean;
  handleForButton?: () => void;
  value?: string;
  classNameInput?: string;
} & React.ComponentPropsWithRef<'input'>;
