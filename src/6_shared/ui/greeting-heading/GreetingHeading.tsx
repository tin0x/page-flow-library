import checkTimeOfDay from '@shared/lib/utils/checkTimeOfDay';
import { useEffect, useState } from 'react';

const ONE_MINUTE_MS = 60 * 1000;

const GreetingHeading = () => {
  const [greeting, setGreeting] = useState(() => checkTimeOfDay(new Date().getHours()));

  useEffect(() => {
    const id = setInterval(() => {
      const currentHour = new Date().getHours();
      const currentGreeting = checkTimeOfDay(currentHour);
      setGreeting(currentGreeting);
    }, ONE_MINUTE_MS);

    return () => clearInterval(id);
  }, []);

  return <p className="text-primary font-bold text-3xl">{greeting}</p>;
};

export default GreetingHeading;
