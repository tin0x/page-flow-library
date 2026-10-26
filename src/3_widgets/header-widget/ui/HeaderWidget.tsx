import type { HeaderWidgetProps } from '@widgets/header-widget/types';

const HeaderWidget = ({ children }: HeaderWidgetProps) => {
  return <header className="flex items-center justify-between">{children}</header>;
};

export default HeaderWidget;
