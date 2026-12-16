'use client';

import { Building2, CalendarDays, Globe, Mail, MapPin } from 'lucide-react';

import ProfileExperience from './ProfileExperience';
import ProfileHeading from '../ProfileHeading';
import ProfileInformationItem from './ProfileInformationItem';

import { ProfileInformationItemType } from '@/types/profile/details';
import { formatDate } from '@/utils/formatDate';
import { ProfileInformationProps } from '@/types/profile/details/profile.information.type';

import '../../../styles/components/profile/details/ProfileInformation.scss';

const getYearsOnGitHub = (createdAt: string): number | null => {
  const currentDate = new Date();
  const joinedDate = new Date(createdAt);

  if (Number.isNaN(joinedDate.getTime())) {
    return null;
  }

  let years = currentDate.getFullYear() - joinedDate.getFullYear();

  const anniversary = new Date(
    currentDate.getFullYear(),
    joinedDate.getMonth(),
    currentDate.getDate(),
  );

  if (currentDate < anniversary) {
    years--;
  }

  return Math.max(0, years);
};

const ProfileInformation = ({ profile }: ProfileInformationProps) => {
  const yearsOnGitHub = getYearsOnGitHub(profile.created_at);

  const information: ProfileInformationItemType[] = [
    {
      id: 'location',
      label: 'Location',
      value: profile.location,
      icon: MapPin,
      accentColor: '#A78BFA',
    },
    {
      id: 'company',
      label: 'Company',
      value: profile.company,
      icon: Building2,
      accentColor: '#60A5FA',
    },
    {
      id: 'website',
      label: 'Website',
      value: profile.blog,
      icon: Globe,
      accentColor: '#34D399',
      href: profile.blog
        ? /^https:\/\//i.test(profile.blog)
          ? profile.blog
          : `https://${profile.blog}`
        : undefined,
    },
    {
      id: 'email',
      label: 'Email',
      value: profile.email,
      icon: Mail,
      accentColor: '#FBBF24',
      href: profile.email ? `mailto:${profile.email}` : undefined,
    },
    {
      id: 'joined-github',
      label: 'Joined GitHub',
      value: formatDate(profile.created_at),
      icon: CalendarDays,
      accentColor: '#F472B6',
    },
  ];

  return (
    <div
      className='profile-information'
      aria-labelledby='profile-information-title'
    >
      <div className='profile-information__container'>
        <ProfileHeading
          id='profile-information-title'
          title='Profile information'
          description='Your profile details and GitHub account history.'
        />

        <div className='profile-information__list'>
          {information.map((item) => (
            <ProfileInformationItem key={item.id} {...item} />
          ))}
        </div>

        <ProfileExperience value={yearsOnGitHub} />
      </div>
    </div>
  );
};

export default ProfileInformation;
