import Skeleton from 'react-loading-skeleton';

import '../../../styles/components/skeletons/profile/ProfileInformationSkeleton.scss';

const ProfileInformationSkeleton = () => {
  return (
    <section className='profile-information-skeleton'>
      <div className='profile-information-skeleton__container'>
        <div className='profile-information-skeleton__header'>
          <Skeleton width={155} height={20} />

          <Skeleton width={210} height={13} />
        </div>

        <div className='profile-information-skeleton__list'>
          {[...Array(5)].map((_, index) => (
            <article key={index} className='profile-information-skeleton__item'>
              <Skeleton width={36} height={36} borderRadius={10} />

              <div
                className='profile-information-skeleton-card__content'
                style={{ width: '100%' }}
              >
                <Skeleton width={65} height={11} />

                <Skeleton width={150} height={14} />
              </div>
            </article>
          ))}
        </div>

        <div className='profile-information-skeleton__experience'>
          <Skeleton width={42} height={42} borderRadius={12} />

          <div>
            <Skeleton width={90} height={11} />

            <Skeleton width={75} height={21} />

            <Skeleton width={145} height={11} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProfileInformationSkeleton;
