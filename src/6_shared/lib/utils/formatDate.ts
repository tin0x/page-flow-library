const formatDate = (date: string) => {
  const targetDate = new Date(date);

  if (isNaN(targetDate.getTime())) {
    return 'unknown';
  }

  return Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(targetDate);
};

export default formatDate;
