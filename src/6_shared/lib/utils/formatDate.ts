const formatDate = (date: string) => {
  const targetDate = new Date(date);

  return Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(targetDate);
};

export default formatDate;
