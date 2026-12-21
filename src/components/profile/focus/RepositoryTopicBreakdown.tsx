import clsx from 'clsx';
import { Tags } from 'lucide-react';

import DevelopmentFocusHeading from './DevelopmentFocusHeading';
import DevelopmentFocusEmptyState from './DevelopmentFocusEmptyState';

import { FocusItem } from '@/types/profile/focus';

import '../../../styles/components/profile/focus/RepositoryTopicBreakdown.scss';

type CustomCSSProperties = React.CSSProperties & {
  '--accent-color': string;
};

interface RepositoryTopicBreakdownProps {
  topics: FocusItem[];
  className?: string;
  style?: React.CSSProperties;
}

const TOPIC_ACCENT = '#2DD4BF';

const RepositoryTopicBreakdown = ({
  topics,
  className,
  style,
}: RepositoryTopicBreakdownProps) => {
  const hasTopics = topics.length > 0;

  return (
    <div
      className={clsx('repository-topic-breakdown', className)}
      style={
        {
          '--accent-color': TOPIC_ACCENT,
          ...style,
        } as CustomCSSProperties
      }
    >
      <DevelopmentFocusHeading
        title='Repository topics'
        description="Topics you've added to your repositories."
        icon={Tags}
      />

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
        <DevelopmentFocusEmptyState type='topics' />
      )}
    </div>
  );
};

export default RepositoryTopicBreakdown;
