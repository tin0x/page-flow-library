type Option = {
  title: string;
  value: string;
};

export type SelectProps = {
  title: string;
  options: Option[];
  selectedValue?: string;
  onSelect: (option: string) => void;
};
