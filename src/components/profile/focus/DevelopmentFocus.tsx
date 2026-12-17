import { Code2, Tags } from 'lucide-react';

import ProfileHeading from '../ProfileHeading';

import { DevelopmentFocusRepository, FocusItem } from '@/types/profile/focus';
import { DevelopmentFocusProps } from '@/types/profile/focus/development.focus.type';

import '../../../styles/components/profile/focus/DevelopmentFocus.scss';

const getLanguages = (
  repositories: DevelopmentFocusRepository[],
): FocusItem[] => {
  const counts = new Map<string, number>();

  repositories.forEach(({ language }) => {
    if (!language) return;

    counts.set(language, (counts.get(language) ?? 0) + 1);
  });

  return Array.from(counts, ([name, count]) => ({
    name,
    count,
  }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);
};

const getTopics = (repositories: DevelopmentFocusRepository[]): FocusItem[] => {
  const counts = new Map<string, number>();

  repositories.forEach(({ topics = [] }) => {
    const uniqueTopics = new Set(
      topics.map((topic) => topic.trim().toLowerCase()).filter(Boolean),
    );

    uniqueTopics.forEach((topic) => {
      counts.set(topic, (counts.get(topic) ?? 0) + 1);
    });
  });

  return Array.from(counts, ([name, count]) => ({
    name,
    count,
  }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 8);
};

const DevelopmentFocus = ({ repositories }: DevelopmentFocusProps) => {
  const topics = getTopics(repositories);
  const languages = getLanguages(repositories);

  return (
    <section className='development-focus'>
      <div className='development-focus__container'>
        <ProfileHeading
          id='development-focus-title'
          title='Development focus'
          description='Technologies and topics across your repositories.'
        />

        <div className='development-focus__content'>
          <div className='development-focus__group'>
            <div className='development-focus__group-header'>
              <div className='development-focus__icon'>
                <Code2
                  size={17}
                  strokeWidth={1.8}
                  role='img'
                  aria-hidden='true'
                  focusable='false'
                />
              </div>

              <div className='development-focus__group-heading'>
                <h3>Languages</h3>

                <p>Languages detected in your repositories</p>
              </div>
            </div>

            {languages.length > 0 ? (
              <div className='development-focus__tags'>
                {languages.map(({ name, count }) => (
                  <span key={name} className='development-focus__tag'>
                    {name}
                    <small>{count}</small>
                  </span>
                ))}
              </div>
            ) : (
              <p className='development-focus__empty'>
                No language information available yet.
              </p>
            )}
          </div>

          <div className='development-focus__divider' aria-hidden='true' />

          <div className='development-focus__group'>
            <div className='development-focus__group-header'>
              <div className='development-focus__icon'>
                <Tags
                  size={17}
                  strokeWidth={1.8}
                  role='img'
                  aria-hidden='true'
                  focusable='false'
                />
              </div>

              <div className='development-focus__group-heading'>
                <h3>Repository topics</h3>

                <p>Topics you&apos;ve added to your repositories</p>
              </div>
            </div>

            {topics.length > 0 ? (
              <div className='development-focus__tags'>
                {topics.map(({ name, count }) => (
                  <span key={name} className='development-focus__tag'>
                    {name}
                    <small>{count}</small>
                  </span>
                ))}
              </div>
            ) : (
              <p className='development-focus__empty'>
                No repository topics available yet.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DevelopmentFocus;
