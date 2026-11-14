type Filter = {
  title: string;
  value: string;
};

export type FilterCheckboxGroupProps = {
  filters: Filter[];
  selectedFilters: string[];
  onSelect: (filter: string) => void;
};
