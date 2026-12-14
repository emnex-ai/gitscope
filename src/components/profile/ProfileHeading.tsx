import clsx from 'clsx';

import { ProfileHeadingProps } from '@/types/profile/profile.heading.type';
import '../../styles/components/profile/ProfileHeading.scss';

const ProfileHeading = ({
  id,
  title,
  description,
  className = '',
  style,
}: ProfileHeadingProps) => {
  return (
    <div className={clsx('profile-heading', className)} style={style}>
      <div className='profile-heading__header'>
        <h2 id={id} className='profile-heading__header--title'>
          {title}
        </h2>

        <p className='profile-heading__header--description'>{description}</p>
      </div>
    </div>
  );
};

export default ProfileHeading;
