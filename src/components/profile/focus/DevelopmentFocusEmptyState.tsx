import clsx from 'clsx';
import { DevelopmentFocusEmptyStateProps } from '@/types/profile/focus/development.focus.empty.state.type';

import '../../../styles/components/profile/focus/DevelopmentFocusEmptyState.scss';

const DevelopmentFocusEmptyState = ({
  text,
  className = '',
  style,
}: DevelopmentFocusEmptyStateProps) => {
  return (
    <div
      className={clsx('development-focus-empty-state', className)}
      style={style}
    >
      <p className='development-focus-empty-state__text'>{text}</p>
    </div>
  );
};

export default DevelopmentFocusEmptyState;
