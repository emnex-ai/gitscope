import { Code2, Sparkles, Tags } from 'lucide-react';

import ProfileHeading from '../ProfileHeading';

import { DevelopmentFocusRepository, FocusItem } from '@/types/profile/focus';
import { DevelopmentFocusProps } from '@/types/profile/focus/development.focus.type';

import { getLanguageColor } from '@/utils/getLanguageColor';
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

  const totalLanguageRepos = languages.reduce(
    (acc, language) => acc + language.count,
    0,
  );

  const topLanguage = languages[0];

  const getShare = (count: number) =>
    totalLanguageRepos > 0 ? (count / totalLanguageRepos) * 100 : 0;

  const hasLanguages = languages.length > 0;
  const hasTopics = topics.length > 0;

  return (
    <section className='development-focus'>
      <div className='development-focus__container'>
        <header className='development-focus__header'>
          <ProfileHeading
            id='development-focus-title'
            title='Development focus'
            description='Technologies and topics across your repositories.'
          />

          <span className='development-focus__repository-count'>
            {repositories.length}{' '}
            {repositories.length === 1 ? 'repository' : 'repositories'}
          </span>
        </header>

        <div className='development-focus__content'>
          <div className='development-focus__languages'>
            <div className='development-focus__section-heading'>
              <div>
                <h3>Primary languages</h3>

                <p>Languages detected across your repositories.</p>
              </div>

              <span className='development-focus__section-icon'>
                <Code2
                  size={17}
                  strokeWidth={1.8}
                  role='img'
                  aria-hidden='true'
                  focusable='false'
                />
              </span>
            </div>

            {hasLanguages ? (
              <>
                <div
                  className='development-focus__language-distribution'
                  role='img'
                  aria-label='Distribution of primary languages across repositories'
                >
                  {languages.map((language) => {
                    const { name, count } = language;

                    const share = getShare(count);
                    const accentColor = getLanguageColor(name);

                    return (
                      <span
                        key={name}
                        className='development-focus__distribution-segment'
                        style={
                          {
                            '--language-accent': accentColor,
                            '--language-share': `${share}%`,
                          } as React.CSSProperties
                        }
                      />
                    );
                  })}
                </div>

                <div className='development-focus__language-list'>
                  {languages.map((language, index) => {
                    const { name, count } = language;

                    const share = getShare(count);
                    const accentColor = getLanguageColor(name);

                    return (
                      <div
                        key={name}
                        className={`development-focus__language-item ${index === 0 ? 'development-focus__featured-language' : ''}`}
                        style={
                          {
                            '--language-accent': accentColor,
                            '--language-share': `${share}%`,
                          } as React.CSSProperties
                        }
                      >
                        <div className='development-focus__language-info'>
                          <span className='development-focus__language-name'>
                            {name}
                          </span>

                          <span className='development-focus__language-count'>
                            {count}
                          </span>
                        </div>

                        <div className='development-focus__language-metrics'>
                          <div className='development-focus__progress-track'>
                            <span className='development-focus__progress-fill' />
                          </div>

                          <span className='development-focus__language-percentage'>
                            {share.toFixed(0)}%
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {topLanguage && (
                  <div className='development-focus__top-language'>
                    <span className='development-focus__top-language-icon'>
                      <Sparkles
                        size={16}
                        strokeWidth={1.8}
                        role='img'
                        aria-hidden='true'
                        focusable='false'
                      />
                    </span>

                    <div>
                      <span>Most represented primary language</span>

                      <strong>{topLanguage.name}</strong>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <p className='development-focus__empty-state'>
                No primary language data available yet.
              </p>
            )}
          </div>

          <div className='development-focus__topics'>
            <div className='development-focus__section-heading'>
              <div>
                <h3>Repository topics</h3>

                <p>Topics you&apos;ve added to your repositories.</p>
              </div>

              <span className='development-focus__section-icon'>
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
                <div className='development-focus__topic-summary'>
                  <strong>{topics.length}</strong>

                  <span>Frequent topics</span>
                </div>

                <div className='development-focus__topic-list'>
                  {topics.map((topic, index) => {
                    const { name, count } = topic;

                    return (
                      <div
                        key={name}
                        className='development-focus__topic-item'
                        style={
                          {
                            '--topic-index': index,
                          } as React.CSSProperties
                        }
                      >
                        <span className='development-focus__topic-name'>
                          <span>#</span>
                          {name}
                        </span>

                        <span className='development-focus__topic-count'>
                          {count}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </>
            ) : (
              <p className='development-focus__empty-state'>
                No repository topics have been added yet.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DevelopmentFocus;
