import clsx from 'clsx';
import { Code2, Sparkles } from 'lucide-react';

import DevelopmentFocusHeading from './DevelopmentFocusHeading';
import DevelopmentFocusEmptyState from './DevelopmentFocusEmptyState';

import { FocusItem } from '@/types/profile/focus';
import { getLanguageColor } from '@/utils/getLanguageColor';

import '../../../styles/components/profile/focus/PrimaryLanguageBreakdown.scss';

type CustomCSSProperties = React.CSSProperties & {
  '--accent-color': string;
};

interface PrimaryLanguageBreakdownProps {
  languages: FocusItem[];
  getShare(count: number): number;
  className?: string;
  style?: React.CSSProperties;
}

const LANGUAGE_ACCENT = '#A78BFA';

const PrimaryLanguageBreakdown = ({
  languages,
  getShare,
  className,
  style,
}: PrimaryLanguageBreakdownProps) => {
  const topLanguage = languages[0];
  const hasLanguages = languages.length > 0;

  return (
    <div
      className={clsx('primary-language-breakdown', className)}
      style={
        {
          '--accent-color': LANGUAGE_ACCENT,
          ...style,
        } as CustomCSSProperties
      }
    >
      <DevelopmentFocusHeading
        title='Primary languages'
        description='Languages detected across your repositories.'
        icon={Code2}
      />

      {hasLanguages ? (
        <>
          <div
            className='primary-language-breakdown__language-distribution'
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
                  className='primary-language-breakdown__distribution-segment'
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

          <div className='primary-language-breakdown__language-list'>
            {languages.map((language, index) => {
              const { name, count } = language;

              const share = getShare(count);
              const accentColor = getLanguageColor(name);

              return (
                <div
                  key={name}
                  className={`primary-language-breakdown__language-item ${index === 0 ? 'primary-language-breakdown__featured-language' : ''}`}
                  style={
                    {
                      '--language-accent': accentColor,
                      '--language-share': `${share}%`,
                    } as React.CSSProperties
                  }
                >
                  <div className='primary-language-breakdown__language-info'>
                    <span className='primary-language-breakdown__language-name'>
                      {name}
                    </span>

                    <span className='primary-language-breakdown__language-count'>
                      {count}
                    </span>
                  </div>

                  <div className='primary-language-breakdown__language-metrics'>
                    <div className='primary-language-breakdown__progress-track'>
                      <span className='primary-language-breakdown__progress-fill' />
                    </div>

                    <span className='primary-language-breakdown__language-percentage'>
                      {share.toFixed(0)}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {topLanguage && (
            <div className='primary-language-breakdown__top-language'>
              <span className='primary-language-breakdown__top-language-icon'>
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
        <DevelopmentFocusEmptyState type='languages' />
      )}
    </div>
  );
};

export default PrimaryLanguageBreakdown;
