import type { RoomId } from './rooms';

export interface TopNavItem {
  label: string;
  roomId: RoomId;
  hash: string;
}

export const primaryNavItems: TopNavItem[] = [
  { label: 'Home', roomId: 'estate', hash: '#estate' },
  { label: 'About', roomId: 'about', hash: '#about' },
  { label: 'Projects', roomId: 'projects', hash: '#projects' },
  { label: 'Experience', roomId: 'experience', hash: '#experience' },
  { label: 'Contact', roomId: 'command', hash: '#contact' },
];
