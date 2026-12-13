'use client';

import { ClockIcon, GlobeIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';

import { getTimezone } from '@/utils/profile/getTimezone';
import { fadeUpVariants } from '@/animations/fade';
import { LocalTimeProps } from '@/types/profile/details/local.time.type';

import '../../../styles/components/profile/details/LocalTime.scss';

const LocalTime = ({ location }: LocalTimeProps) => {
  const [time, setTime] = useState('');

  const timezone = useMemo(() => getTimezone(location), [location]);

  const formattedWeekDay = useMemo(() => {
    return new Intl.DateTimeFormat('en-US', {
      weekday: 'long',
      timeZone: timezone,
    }).format(new Date());
  }, [timezone]);

  const formattedDate = useMemo(() => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      year: '2-digit',
      timeZone: timezone,
    }).format(new Date());
  }, [timezone]);

  useEffect(() => {
    const updateTime = () => {
      const formatted = new Intl.DateTimeFormat('en-US', {
        hour: 'numeric',
        minute: 'numeric',
        second: 'numeric',
        hour12: true,
        timeZone: timezone,
      }).format(new Date());

      setTime(formatted);
    };

    updateTime();

    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [timezone]);

  return (
    <motion.aside
      variants={fadeUpVariants}
      transition={{ duration: 0.3 }}
      className='local-time'
      aria-labelledby='local-time-title'
    >
      <div className='local-time__container'>
        <header className='local-time__header'>
          <div className='local-time__icon' aria-hidden='true'>
            <ClockIcon
              size={20}
              strokeWidth={1.8}
              role='img'
              aria-hidden='true'
              focusable='false'
            />
          </div>

          <div className='local-time__content'>
            <h2 id='current-time-title' className='local-time__title'>
              Local time
            </h2>

            <p className='local-time__description'>Current timezone</p>
          </div>
        </header>

        <div className='local-time__body'>
          <strong className='local-time__time'>{time}</strong>

          <div className='local-time__timezone'>
            <GlobeIcon
              size={16}
              strokeWidth={1.8}
              role='img'
              aria-hidden='true'
              focusable='false'
            />

            <span className='local-time__timezone--value'>{timezone}</span>
          </div>
        </div>

        <footer className='local-time__footer'>
          <time
            dateTime={formattedWeekDay}
            className='local-time__footer--week'
          >
            {formattedWeekDay}
          </time>

          <time dateTime={formattedDate} className='local-time__footer--date'>
            {formattedDate}
          </time>
        </footer>
      </div>
    </motion.aside>
  );
};

export default LocalTime;
