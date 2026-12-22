import Skeleton from 'react-loading-skeleton';
import '../../../styles/components/skeletons/profile/DevelopmentFocusSkeleton.scss';

const DevelopmentFocusSkeleton = () => {
  return (
    <div className='development-focus-skeleton'>
      <header className='development-focus-skeleton__header'>
        <div className='development-focus-skeleton__heading'>
          <Skeleton width={42} height={42} borderRadius={11} />

          <div className='development-focus-skeleton__heading-text'>
            <Skeleton width={145} height={17} />

            <Skeleton width={225} height={12} />
          </div>
        </div>

        <Skeleton width={112} height={29} borderRadius={8} />
      </header>

      <div className='development-focus-skeleton__content'>
        <div className='development-focus-skeleton__section'>
          <div className='development-focus-skeleton__section-heading'>
            <div>
              <Skeleton width={130} height={15} />

              <Skeleton width={205} height={12} />
            </div>

            <Skeleton width={34} height={34} borderRadius={10} />
          </div>

          <Skeleton
            height={9}
            borderRadius={20}
            className='development-focus-skeleton__distribution'
          />

          <div className='development-focus-skeleton__language-list'></div>
        </div>
      </div>
    </div>
  );
};

export default DevelopmentFocusSkeleton;
