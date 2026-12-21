import clsx from 'clsx';
import { Code2, Tags } from 'lucide-react';

import { DevelopmentFocusEmptyStateProps } from '@/types/profile/focus/development.focus.empty.state.type';

import '../../../styles/components/profile/focus/DevelopmentFocusEmptyState.scss';

const content = {
  languages: {
    icon: Code2,
    title: 'No language data yet',
    description: "Your repositories don't have any detected primary languages.",
  },
  topics: {
    icon: Tags,
    title: 'No topics data yet',
    description:
      'Add topics to your repositories to see them represented here.',
  },
};

const DevelopmentFocusEmptyState = ({
  type,
  className = '',
  style,
}: DevelopmentFocusEmptyStateProps) => {
  const { icon: Icon, title, description } = content[type];

  return (
    <div
      className={clsx('development-focus-empty-state', className)}
      style={style}
    >
      <div className='development-focus-empty-state__icon'>
        <Icon
          size={20}
          strokeWidth={1.8}
          role='img'
          aria-hidden='true'
          focusable='false'
        />
      </div>

      <div className='development-focus-empty-state__content'>
        <h4 className='development-focus-empty-state__content--title'>
          {title}
        </h4>

        <p className='development-focus-empty-state__content--description'>
          {description}
        </p>
      </div>
    </div>
  );
};

export default DevelopmentFocusEmptyState;
