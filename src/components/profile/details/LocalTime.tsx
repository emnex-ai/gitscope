'use client';

import { useEffect, useMemo, useState } from 'react';
import { Clock3, Globe2, MapPin } from 'lucide-react';

import { getTimezone } from '@/utils/profile/getTimezone';
import { LocalTimeProps } from '@/types/profile/details/local.time.type';

import '../../../styles/components/profile/details/LocalTime.scss';

const LocalTime = ({ location }: LocalTimeProps) => {
  const [currentTime, setCurrentTime] = useState('');

  const timeZone = useMemo(() => getTimezone(location), [location]);

  const isValidTimeZone = (() => {
    if (!timeZone) return false;

    try {
      new Intl.DateTimeFormat('en', { timeZone });
      return true;
    } catch {
      return false;
    }
  })();

  const formattedDate = useMemo(() => {
    if (!currentTime || !isValidTimeZone || !timeZone)
      return 'Date unavailable';

    return new Intl.DateTimeFormat('en-US', {
      timeZone,
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date());
  }, [currentTime, isValidTimeZone, timeZone]);

  const formatOffset = useMemo(() => {
    if (!currentTime || !isValidTimeZone || !timeZone)
      return 'UTC offset unavailable';

    const parts = new Intl.DateTimeFormat('en', {
      timeZone,
      timeZoneName: 'shortOffset',
    }).formatToParts(new Date());

    return parts.find((part) => part.type === 'timeZoneName')?.value ?? 'UTC';
  }, [currentTime, isValidTimeZone, timeZone]);

  useEffect(() => {
    const updateTime = () => {
      // if (!currentTime || !isValidTimeZone || !timeZone) return '--:--:--';

      const formatted = new Intl.DateTimeFormat('en-US', {
        timeZone,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hourCycle: 'h23',
      }).format(new Date());

      setCurrentTime(formatted);
    };

    updateTime();

    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [timeZone]);

  return (
    <aside className='local-time' aria-labelledby='local-time-title'>
      <div className='local-time__container'>
        <div className='local-time__glow' />

        <header className='local-time__header'>
          <div className='local-time__heading'>
            <div className='local-time__icon' aria-hidden='true'>
              <Clock3
                size={19}
                strokeWidth={1.8}
                role='img'
                aria-hidden='true'
                focusable='false'
              />
            </div>

            <div className='local-time__content'>
              <h2
                id='current-time-title'
                className='local-time__content--title'
              >
                Local time
              </h2>

              <p className='local-time__content--description'>
                Developer&apos;s current time
                {/* Current timezone */}
              </p>
            </div>
          </div>

          <span className='local-time__live'>Live</span>
        </header>

        <div className='local-time__clock'>
          <time dateTime={currentTime} className='local-time__clock--digits'>
            {currentTime}
          </time>

          <span className='local-time__clock--date'>{formattedDate}</span>
        </div>

        <div className='local-time__details'>
          <div className='local-time__location'>
            <div className='local-time__detail-icon'>
              <MapPin
                size={17}
                strokeWidth={1.8}
                role='img'
                aria-hidden='true'
                focusable='false'
              />
            </div>

            <div className='local-time__info'>
              <span className='local-time__info--label'>Location</span>

              <strong className='local-time__info--value'>
                {location || 'Location unavailable'}
              </strong>
            </div>
          </div>

          <div className='local-time__timezone'>
            <div className='local-time__detail-icon'>
              <Globe2
                size={17}
                strokeWidth={1.8}
                role='img'
                aria-hidden='true'
                focusable='false'
              />
            </div>

            <div className='local-time__info'>
              <span className='local-time__info--label'>Timezone</span>

              <strong className='local-time__info--value'>
                {isValidTimeZone ? timeZone : 'Unknown'}
              </strong>
            </div>

            <small>{formatOffset}</small>
          </div>
        </div>

        {/* <div className='local-time__body'>
          <time dateTime={currentTime} className='local-time__time'>
            {currentTime}
          </time>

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
        </div> */}

        {/* <footer className='local-time__footer'>
          <time
            dateTime={formattedWeekDay}
            className='local-time__footer--week'
          >
            {formattedWeekDay}
          </time>

          <time dateTime={formattedDate} className='local-time__footer--date'>
            {formattedDate}
          </time>
        </footer> */}
      </div>
    </aside>
  );
};

export default LocalTime;
