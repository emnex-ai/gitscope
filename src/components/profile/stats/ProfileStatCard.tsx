'use client';

import clsx from 'clsx';

import Counter from '../../ui/Counter';

import { formatNumber } from '@/utils/formatNumber';
import { ProfileStat } from '@/types/profile/stats';
import { ProfileStatCardProps } from '@/types/profile/stats/profile.stat.card.type';

import '../../../styles/components/profile/stats/ProfileStatCard.scss';

type CustomCSSProperties = React.CSSProperties & {
  '--accent-color': string;
};

const ACCENT_COLORS: Record<ProfileStat['accent'], string> = {
  purple: '#A78BFA',
  blue: '#60A5FA',
  green: '#34D399',
  amber: '#FBBF24',
};

const ProfileStatCard = ({
  icon: Icon,
  label,
  value,
  accent,
  className = '',
  style,
}: ProfileStatCardProps) => {
  const accentColor = ACCENT_COLORS[accent];

  return (
    <article
      className={clsx('profile-stat-card', className)}
      style={
        {
          '--accent-color': accentColor,
          ...style,
        } as CustomCSSProperties
      }
      aria-label={`${label}: ${formatNumber(value)}`}
    >
      <div className='profile-stat-card__rail' aria-hidden='true'>
        <span className='profile-stat-card__marker' />
      </div>

      <div className='profile-stat-card__content'>
        <div className='profile-stat-card__header'>
          <div className='profile-stat-card__header--icon' aria-hidden='true'>
            <Icon
              size={22}
              strokeWidth={2}
              role='img'
              aria-hidden='true'
              focusable='false'
            />
          </div>

          <span className='profile-stat-card__header--label'>{label}</span>
        </div>

        <div className='profile-stat-card__value'>
          <Counter value={value} />
        </div>
      </div>
    </article>
  );
};

export default ProfileStatCard;
