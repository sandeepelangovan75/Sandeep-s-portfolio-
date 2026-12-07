export type RoomId =
  | 'estate'
  | 'about'
  | 'projects'
  | 'experience'
  | 'command';

export interface RoomCameraSpec {
  id: RoomId;
  label: string;
  shortLabel: string;
  roomTitle: string;
  subtitle: string;
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
  mobileCameraPosition: [number, number, number];
  mobileCameraTarget: [number, number, number];
}

export const roomSpecs: Record<RoomId, RoomCameraSpec> = {
  estate: {
    id: 'estate',
    label: 'Home',
    shortLabel: 'Estate',
    roomTitle: "SANDEEP'S ESTATE",
    subtitle: 'Courtyard, Central Monument, Vehicle Showcase & Ongoing Garage',
    cameraPosition: [0, 7.2, 27],
    cameraTarget: [0, 2.8, 0],
    mobileCameraPosition: [0, 8.8, 33],
    mobileCameraTarget: [0, 2.6, 0],
  },
  about: {
    id: 'about',
    label: 'About',
    shortLabel: 'Gallery',
    roomTitle: 'Personal Gallery',
    subtitle: 'Portrait Centerpiece, Journey, Interests & Philosophy',
    cameraPosition: [0, 2.5, 7.6],
    cameraTarget: [0, 2.2, -1.8],
    mobileCameraPosition: [0, 2.6, 9.2],
    mobileCameraTarget: [0, 2.2, -1.8],
  },
  projects: {
    id: 'projects',
    label: 'Projects',
    shortLabel: 'Library',
    roomTitle: 'HELIO-DRAKON Royal Library',
    subtitle: 'Dynamically Generated Bookshelves & Project Archives',
    cameraPosition: [0, 2.8, 8.8],
    cameraTarget: [0, 2.5, -2.5],
    mobileCameraPosition: [0, 3.0, 10.6],
    mobileCameraTarget: [0, 2.5, -2.5],
  },
  experience: {
    id: 'experience',
    label: 'Experience',
    shortLabel: 'Hallway',
    roomTitle: 'Achievement Gallery',
    subtitle: 'Framed Milestones, Display Cabinets & Timeline Hallway',
    cameraPosition: [0, 2.5, 9.6],
    cameraTarget: [0, 2.1, -3.5],
    mobileCameraPosition: [0, 2.7, 11.4],
    mobileCameraTarget: [0, 2.1, -3.5],
  },
  command: {
    id: 'command',
    label: 'Contact',
    shortLabel: 'Command Chamber',
    roomTitle: 'First Floor — Command Chamber',
    subtitle: 'Computer 01 (Identity & Contact) · Computer 02 (Technical Arsenal)',
    cameraPosition: [0, 2.8, 7.2],
    cameraTarget: [0, 1.7, -1.8],
    mobileCameraPosition: [0, 3.1, 8.8],
    mobileCameraTarget: [0, 1.7, -1.8],
  },
};

export const roomOrder: RoomId[] = [
  'estate',
  'about',
  'projects',
  'experience',
  'command',
];
