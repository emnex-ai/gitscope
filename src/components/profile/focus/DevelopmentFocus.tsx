import { Code2, Tags } from 'lucide-react';

import ProfileHeading from '../ProfileHeading';
import { DevelopmentFocusProps } from '@/types/profile/focus/development.focus.type';

import '../../../styles/components/profile/focus/DevelopmentFocus.scss';

const DevelopmentFocus = ({ repositories }: DevelopmentFocusProps) => {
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

            <div className='development-focus__tags'>
              <span className='development-focus__tag'>
                TypeScript
                <small>30</small>
              </span>

              <span className='development-focus__tag'>
                JavaScript
                <small>18</small>
              </span>

              <span className='development-focus__tag'>
                SCSS
                <small>50</small>
              </span>
            </div>

            <p className='development-focus__empty'>
              No language information available yet.
            </p>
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

            <div className='development-focus__tags'>
              <span className='development-focus__tag'>
                Node.js
                <small>100</small>
              </span>

              <span className='development-focus__tag'>
                React
                <small>70</small>
              </span>

              <span className='development-focus__tag'>
                Next.js
                <small>10</small>
              </span>
            </div>

            <p className='development-focus__empty'>
              No repository topics available yet.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DevelopmentFocus;
