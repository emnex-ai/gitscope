import clsx from 'clsx';

import { ProfileInformationItemProps } from '@/types/profile/details/profile.information.item.type';
import '../../../styles/components/profile/details/ProfileInformationItem.scss';

type CustomCSSProperties = React.CSSProperties & {
  '--accent-color': string;
};

const ProfileInformationCard = ({
  label,
  value,
  href,
  icon: Icon,
  accentColor,
  className = '',
  style,
}: ProfileInformationItemProps) => {
  return (
    <article
      className={clsx('profile-information-item', className)}
      style={
        {
          '--accent-color': accentColor,
          ...style,
        } as CustomCSSProperties
      }
      aria-label={`${label}: ${value}`}
    >
      <div className='profile-information-item__icon'>
        <Icon
          size={17}
          strokeWidth={1.8}
          role='img'
          aria-hidden='true'
          focusable='false'
        />
      </div>

      <div className='profile-information-item__content'>
        <span className='profile-information-item__content--label'>
          {label}
        </span>

        {value ? (
          label === 'Joined GitHub' ? (
            <time
              dateTime={label === 'Joined GitHub' ? value : undefined}
              className='profile-information-item__content--value'
            >
              {value}
            </time>
          ) : href ? (
            <a
              href={href}
              target={label === 'website' ? '_blank' : undefined}
              rel={label === 'website' ? 'noopener noreferrer' : undefined}
              className='profile-information-item__content--value profile-information-item__content--link'
            >
              {value}
            </a>
          ) : (
            <strong className='profile-information-item__content--value'>
              {value}
            </strong>
          )
        ) : (
          <span className='profile-information-item__content--empty'>
            Not provided
          </span>
        )}
      </div>
    </article>
  );
};

export default ProfileInformationCard;
