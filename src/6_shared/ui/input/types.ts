export type InputProps = {
  isPassword?: boolean;
  isSearch?: boolean;
  handleForButton?: () => void;
  classNameInput?: string;
} & React.ComponentPropsWithRef<'input'>;
