import {
  Ambulance,
  Bus,
  Droplets,
  Flame,
  Hospital,
  Landmark,
  Phone,
  Shield,
  Zap,
} from 'lucide-react';
import type {CategoryId} from '../data/bhairabContacts';

export interface CategoryThemeSpec {
  accentHex: string;
  topBarClass: string;
  iconBgClass: string;
  iconTextClass: string;
  pillBgClass: string;
}

export const CATEGORY_THEME: Record<CategoryId, CategoryThemeSpec> = {
  fire: {
    accentHex: '#F06431',
    topBarClass: 'bg-[#F06431]',
    iconBgClass:
      'bg-gradient-to-br from-[#FFA45B] via-[#F97E3F] to-[#EA592A] shadow-[0_6px_14px_-2px_rgba(234,89,42,0.44)] ring-1 ring-inset ring-white/30',
    iconTextClass: 'text-white',
    pillBgClass: 'bg-[#F06431]',
  },
  police: {
    accentHex: '#2A4369',
    topBarClass: 'bg-[#2A4369]',
    iconBgClass:
      'bg-gradient-to-br from-[#5274A3] via-[#375480] to-[#1F3558] shadow-[0_6px_14px_-2px_rgba(31,53,88,0.44)] ring-1 ring-inset ring-white/25',
    iconTextClass: 'text-white',
    pillBgClass: 'bg-[#2A4369]',
  },
  hospital: {
    accentHex: '#DF4156',
    topBarClass: 'bg-[#DF4156]',
    iconBgClass:
      'bg-gradient-to-br from-[#FC7787] via-[#EE5266] to-[#D6364B] shadow-[0_6px_14px_-2px_rgba(214,54,75,0.42)] ring-1 ring-inset ring-white/30',
    iconTextClass: 'text-white',
    pillBgClass: 'bg-[#DF4156]',
  },
  ambulance: {
    accentHex: '#3D73DC',
    topBarClass: 'bg-[#3D73DC]',
    iconBgClass:
      'bg-gradient-to-br from-[#74ADFF] via-[#4E86EB] to-[#3164C9] shadow-[0_6px_14px_-2px_rgba(49,100,201,0.42)] ring-1 ring-inset ring-white/30',
    iconTextClass: 'text-white',
    pillBgClass: 'bg-[#3D73DC]',
  },
  electricity: {
    accentHex: '#EE9E23',
    topBarClass: 'bg-[#EE9E23]',
    iconBgClass:
      'bg-gradient-to-br from-[#FFD96E] via-[#F7B73A] to-[#E6931B] shadow-[0_6px_14px_-2px_rgba(230,147,27,0.44)] ring-1 ring-inset ring-white/35',
    iconTextClass: 'text-white',
    pillBgClass: 'bg-[#EE9E23]',
  },
  municipality: {
    accentHex: '#2B9370',
    topBarClass: 'bg-[#2B9370]',
    iconBgClass:
      'bg-gradient-to-br from-[#64CA9F] via-[#3EAA82] to-[#238665] shadow-[0_6px_14px_-2px_rgba(35,134,101,0.42)] ring-1 ring-inset ring-white/30',
    iconTextClass: 'text-white',
    pillBgClass: 'bg-[#2B9370]',
  },
  transport: {
    accentHex: '#426CC6',
    topBarClass: 'bg-[#426CC6]',
    iconBgClass:
      'bg-gradient-to-br from-[#749EEB] via-[#537FD8] to-[#365DB8] shadow-[0_6px_14px_-2px_rgba(54,93,184,0.42)] ring-1 ring-inset ring-white/30',
    iconTextClass: 'text-white',
    pillBgClass: 'bg-[#426CC6]',
  },
  blood: {
    accentHex: '#D7364B',
    topBarClass: 'bg-[#D7364B]',
    iconBgClass:
      'bg-gradient-to-br from-[#FA7383] via-[#E84D61] to-[#CE2E43] shadow-[0_6px_14px_-2px_rgba(206,46,67,0.42)] ring-1 ring-inset ring-white/30',
    iconTextClass: 'text-white',
    pillBgClass: 'bg-[#D7364B]',
  },
  other: {
    accentHex: '#624FC6',
    topBarClass: 'bg-[#624FC6]',
    iconBgClass:
      'bg-gradient-to-br from-[#9584E6] via-[#7562D5] to-[#5642BA] shadow-[0_6px_14px_-2px_rgba(86,66,186,0.42)] ring-1 ring-inset ring-white/30',
    iconTextClass: 'text-white',
    pillBgClass: 'bg-[#624FC6]',
  },
};

interface CategoryIconProps {
  categoryId: CategoryId;
  size?: 'sm' | 'md' | 'lg';
}

export function CategoryIcon({categoryId, size = 'lg'}: CategoryIconProps) {
  const theme = CATEGORY_THEME[categoryId];
  const boxClass =
    size === 'lg'
      ? 'h-12 w-12 rounded-[14px]'
      : size === 'md'
        ? 'h-11 w-11 sm:h-12 sm:w-12 rounded-[13px]'
        : 'h-10 w-10 sm:h-11 sm:w-11 rounded-[12px]';
  const iconClass =
    size === 'lg'
      ? 'h-6 w-6'
      : size === 'md'
        ? 'h-5.5 w-5.5 sm:h-6 sm:w-6'
        : 'h-5 w-5 sm:h-5.5 sm:w-5.5';

  const renderIcon = () => {
    switch (categoryId) {
      case 'police':
        return <Shield className={iconClass} strokeWidth={2.2} aria-hidden="true" />;
      case 'fire':
        return <Flame className={iconClass} strokeWidth={2.2} aria-hidden="true" />;
      case 'ambulance':
        return <Ambulance className={iconClass} strokeWidth={2.1} aria-hidden="true" />;
      case 'hospital':
        return <Hospital className={iconClass} strokeWidth={2.1} aria-hidden="true" />;
      case 'electricity':
        return <Zap className={iconClass} strokeWidth={2.2} aria-hidden="true" />;
      case 'municipality':
        return <Landmark className={iconClass} strokeWidth={2.1} aria-hidden="true" />;
      case 'transport':
        return <Bus className={iconClass} strokeWidth={2.1} aria-hidden="true" />;
      case 'blood':
        return <Droplets className={iconClass} strokeWidth={2.2} aria-hidden="true" />;
      case 'other':
        return <Phone className={iconClass} strokeWidth={2.2} aria-hidden="true" />;
    }
  };

  return (
    <div
      className={`flex shrink-0 items-center justify-center ${boxClass} ${theme.iconBgClass} ${theme.iconTextClass}`}
    >
      {renderIcon()}
    </div>
  );
}
