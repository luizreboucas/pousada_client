import { icons } from '../../../assets/icons';

export interface IconProps {
  name: keyof typeof icons;
  className?: string;
}

export function useIcon({ name, className = '' }: IconProps) {
  return { path: icons[name], className: `icon ${className}` };
}
