import Skeleton from 'react-loading-skeleton';

import '../../../styles/components/skeletons/profile/LocalTimeSkeleton.scss';

const LocalTimeSkeleton = () => {
  return (
    <aside className='local-time-skeleton'>
      <div className='local-time-skeleton__container'>
        <div className='local-time-skeleton__header'>
          <div className='local-time-skeleton__heading'>
            <Skeleton width={42} height={42} borderRadius={12} />

            <div className='local-time-skeleton__content'>
              <Skeleton width={95} height={17} />

              <Skeleton width={135} height={12} />
            </div>
          </div>

          <Skeleton width={60} height={32} borderRadius={999} />
        </div>

        <div className='local-time-skeleton__clock'>
          <Skeleton width='30%' height={44} />

          <Skeleton width={200} height={13} />
        </div>

        <div className='local-time-skeleton__details'>
          <div className='local-time-skeleton__location'>
            <Skeleton width={34} height={34} borderRadius={10} />

            <div className='local-time-skeleton__detail-content'>
              <Skeleton width={70} height={13} />

              <Skeleton width={120} height={16} />
            </div>
          </div>

          <div className='local-time-skeleton__timezone'>
            <Skeleton width={34} height={34} borderRadius={10} />

            <div className='local-time-skeleton__detail-content'>
              <Skeleton width={70} height={13} />

              <Skeleton width={120} height={16} />
            </div>

            <Skeleton width={30} height={13} />
          </div>
        </div>
      </div>
    </aside>
  );
};

export default LocalTimeSkeleton;
