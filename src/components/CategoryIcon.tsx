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
  police: {
    accentHex: '#1B2A41',
    topBarClass: 'bg-[#1B2A41]',
    iconBgClass: 'bg-[#1B2A41]/10',
    iconTextClass: 'text-[#1B2A41]',
    pillBgClass: 'bg-[#1B2A41]',
  },
  fire: {
    accentHex: '#D94848',
    topBarClass: 'bg-[#D94848]',
    iconBgClass: 'bg-[#D94848]/12',
    iconTextClass: 'text-[#D94848]',
    pillBgClass: 'bg-[#D94848]',
  },
  ambulance: {
    accentHex: '#4A9A6A',
    topBarClass: 'bg-[#4A9A6A]',
    iconBgClass: 'bg-[#4A9A6A]/12',
    iconTextClass: 'text-[#4A9A6A]',
    pillBgClass: 'bg-[#4A9A6A]',
  },
  hospital: {
    accentHex: '#3A9AA8',
    topBarClass: 'bg-[#3A9AA8]',
    iconBgClass: 'bg-[#3A9AA8]/12',
    iconTextClass: 'text-[#3A9AA8]',
    pillBgClass: 'bg-[#3A9AA8]',
  },
  electricity: {
    accentHex: '#D18A3A',
    topBarClass: 'bg-[#D18A3A]',
    iconBgClass: 'bg-[#D18A3A]/12',
    iconTextClass: 'text-[#D18A3A]',
    pillBgClass: 'bg-[#D18A3A]',
  },
  municipality: {
    accentHex: '#3B6FD4',
    topBarClass: 'bg-[#3B6FD4]',
    iconBgClass: 'bg-[#3B6FD4]/12',
    iconTextClass: 'text-[#2E5AB8]',
    pillBgClass: 'bg-[#3B6FD4]',
  },
  transport: {
    accentHex: '#2B8A7E',
    topBarClass: 'bg-[#2B8A7E]',
    iconBgClass: 'bg-[#2B8A7E]/12',
    iconTextClass: 'text-[#227167]',
    pillBgClass: 'bg-[#2B8A7E]',
  },
  blood: {
    accentHex: '#C93B5B',
    topBarClass: 'bg-[#C93B5B]',
    iconBgClass: 'bg-[#C93B5B]/12',
    iconTextClass: 'text-[#B22D4C]',
    pillBgClass: 'bg-[#C93B5B]',
  },
  other: {
    accentHex: '#7A6AC9',
    topBarClass: 'bg-[#7A6AC9]',
    iconBgClass: 'bg-[#7A6AC9]/12',
    iconTextClass: 'text-[#7A6AC9]',
    pillBgClass: 'bg-[#7A6AC9]',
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
      ? 'h-12 w-12 rounded-xl'
      : size === 'md'
        ? 'h-10 w-10 sm:h-11 sm:w-11 rounded-xl'
        : 'h-8.5 w-8.5 sm:h-9.5 sm:w-9.5 rounded-lg';
  const iconClass =
    size === 'lg'
      ? 'h-6 w-6'
      : size === 'md'
        ? 'h-5 w-5 sm:h-5.5 sm:w-5.5'
        : 'h-4.5 w-4.5 sm:h-5 sm:w-5';

  const renderIcon = () => {
    switch (categoryId) {
      case 'police':
        return <Shield className={iconClass} aria-hidden="true" />;
      case 'fire':
        return <Flame className={iconClass} aria-hidden="true" />;
      case 'ambulance':
        return <Ambulance className={iconClass} aria-hidden="true" />;
      case 'hospital':
        return <Hospital className={iconClass} aria-hidden="true" />;
      case 'electricity':
        return <Zap className={iconClass} aria-hidden="true" />;
      case 'municipality':
        return <Landmark className={iconClass} aria-hidden="true" />;
      case 'transport':
        return <Bus className={iconClass} aria-hidden="true" />;
      case 'blood':
        return <Droplets className={iconClass} aria-hidden="true" />;
      case 'other':
        return <Phone className={iconClass} aria-hidden="true" />;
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
