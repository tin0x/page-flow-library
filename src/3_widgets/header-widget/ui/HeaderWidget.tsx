import type { HeaderWidgetProps } from '@widgets/header-widget/types';

const HeaderWidget = ({ children }: HeaderWidgetProps) => {
  return <header className="mb-10 lg:mb-15 gap-10 flex items-center justify-between">{children}</header>;
};

export default HeaderWidget;
