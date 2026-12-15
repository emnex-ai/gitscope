import clsx from 'clsx';

import LocalTime from './LocalTime';
import ProfileInformation from './ProfileInformation';

import LocalTimeSkeleton from '@/components/skeletons/profile/LocalTimeSkeleton';
import ProfileInformationSkeleton from '@/components/skeletons/profile/ProfileInformationSkeleton';

import { ProfileDetailsProps } from '@/types/profile/details/profile.details.type';
import '../../../styles/components/profile/details/ProfileDetails.scss';

const ProfileDetails = ({
  profile,
  isLoading,
  className = '',
  style,
}: ProfileDetailsProps) => {
  return (
    <section className={clsx('profile-details', className)} style={style}>
      <div className='profile-details__grid'>
        {isLoading ? (
          <ProfileInformationSkeleton />
        ) : (
          <ProfileInformation profile={profile} />
        )}

        {isLoading ? (
          <LocalTimeSkeleton />
        ) : (
          <LocalTime location={profile.location} />
        )}
      </div>
    </section>
  );
};

export default ProfileDetails;
