import PrimaryLanguageBreakdown from './PrimaryLanguageBreakdown';
import ProfileHeading from '../ProfileHeading';
import RepositoryTopicBreakdown from './RepositoryTopicBreakdown';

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

  const totalLanguageRepos = languages.reduce(
    (acc, language) => acc + language.count,
    0,
  );

  const getShare = (count: number) =>
    totalLanguageRepos > 0 ? (count / totalLanguageRepos) * 100 : 0;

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
          <PrimaryLanguageBreakdown languages={languages} getShare={getShare} />

          <RepositoryTopicBreakdown topics={topics} />
        </div>
      </div>
    </section>
  );
};

export default DevelopmentFocus;
