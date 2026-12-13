import clsx from 'clsx';
import { CalendarDays } from 'lucide-react';

import { ProfileExperienceProps } from '@/types/profile/details/profile.experience.type';
import '../../../styles/components/profile/details/ProfileExperience.scss';

const ProfileExperience = ({
  yearsOnGitHub,
  className,
  style,
}: ProfileExperienceProps) => {
  return (
    <div className={clsx('profile-experience', className)} style={style}>
      <div className='profile-experience__icon'>
        <CalendarDays
          size={17}
          strokeWidth={1.8}
          role='img'
          aria-hidden='true'
          focusable='false'
        />
      </div>

      <div className='profile-experience__content'>
        <span className='profile-experience__content--label'>
          GitHub journey
        </span>

        <strong className='profile-experience__content--value'>
          {yearsOnGitHub === null
            ? 'Unknown'
            : `${yearsOnGitHub} ${yearsOnGitHub === 1 ? 'year' : 'years'}`}
        </strong>

        <small className='profile-experience__content--text'>
          On GitHub and counting
        </small>
      </div>
    </div>
  );
};

export default ProfileExperience;
