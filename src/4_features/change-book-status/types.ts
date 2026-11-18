export type Status = 'all' | 'reading' | 'finished' | 'favorites';

export type ChangeBookStatusProps = {
  status: Status;
  bookId: string;
  children: React.ReactNode;
};

export type ChangeBookStatusArgs = {
  status: Status;
  bookId: string;
};
