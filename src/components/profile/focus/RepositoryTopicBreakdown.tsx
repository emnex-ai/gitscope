import clsx from 'clsx';
import { Tags } from 'lucide-react';

import DevelopmentFocusEmptyState from './DevelopmentFocusEmptyState';

import { FocusItem } from '@/types/profile/focus';

import '../../../styles/components/profile/focus/RepositoryTopicBreakdown.scss';

interface RepositoryTopicBreakdownProps {
  topics: FocusItem[];
  className?: string;
  style?: React.CSSProperties;
}

const RepositoryTopicBreakdown = ({
  topics,
  className,
  style,
}: RepositoryTopicBreakdownProps) => {
  const hasTopics = topics.length > 0;

  return (
    <div
      className={clsx('repository-topic-breakdown', className)}
      style={style}
    >
      <div className='repository-topic-breakdown__section-heading'>
        <div>
          <h3>Repository topics</h3>

          <p>Topics you&apos;ve added to your repositories.</p>
        </div>

        <span className='repository-topic-breakdown__section-icon'>
          <Tags
            size={17}
            strokeWidth={1.8}
            role='img'
            aria-hidden='true'
            focusable='false'
          />
        </span>
      </div>

      {hasTopics ? (
        <>
          <div className='repository-topic-breakdown__topic-summary'>
            <strong>{topics.length}</strong>

            <span>Frequent topics</span>
          </div>

          <div className='repository-topic-breakdown__topic-list'>
            {topics.map((topic, index) => {
              const { name, count } = topic;

              return (
                <div
                  key={name}
                  className='repository-topic-breakdown__topic-item'
                  style={
                    {
                      '--topic-index': index,
                    } as React.CSSProperties
                  }
                >
                  <span className='repository-topic-breakdown__topic-name'>
                    <span>#</span>
                    {name}
                  </span>

                  <span className='repository-topic-breakdown__topic-count'>
                    {count}
                  </span>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <DevelopmentFocusEmptyState text='No repository topics have been added yet.' />
      )}
    </div>
  );
};

export default RepositoryTopicBreakdown;
