import PrintDate from '@features/print-date/ui/PrintDate';

const HeaderWidget = () => {
  return (
    <header className="flex items-center justify-between">
      <PrintDate />
    </header>
  );
};

export default HeaderWidget;
