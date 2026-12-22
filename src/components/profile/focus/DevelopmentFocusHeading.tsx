import clsx from 'clsx';
import { DevelopmentFocusHeadingProps } from '@/types/profile/focus/development.focus.heading.type';

import '../../../styles/components/profile/focus/DevelopmentFocusHeading.scss';

const DevelopmentFocusHeading = ({
  title,
  description,
  icon: Icon,
  className = '',
  style,
}: DevelopmentFocusHeadingProps) => {
  return (
    <div className={clsx('development-focus-heading', className)} style={style}>
      <div className='development-focus-heading__content'>
        <h3 className='development-focus-heading__content--title'>{title}</h3>

        <p className='development-focus-heading__content--description'>
          {description}
        </p>
      </div>

      <span className='development-focus-heading__icon'>
        <Icon
          size={17}
          strokeWidth={1.8}
          role='img'
          aria-hidden='true'
          focusable='false'
        />
      </span>
    </div>
  );
};

export default DevelopmentFocusHeading;
