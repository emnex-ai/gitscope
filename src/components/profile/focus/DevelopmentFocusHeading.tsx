import clsx from 'clsx';
import { type LucideIcon } from 'lucide-react';

import '../../../styles/components/profile/focus/DevelopmentFocusHeading.scss';

interface DevelopmentFocusHeadingProps {
  title: string;
  description: string;
  icon: LucideIcon | React.ComponentType;
  className?: string;
  style?: React.CSSProperties;
}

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
