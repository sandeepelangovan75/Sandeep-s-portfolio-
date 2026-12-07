/* Central Asset Configuration
 * Replace any file inside public/assets/ using the SAME filename.
 * No component code changes are required when updating assets.
 */

export const assetConfig = {
  images: {
    mansionExterior: '/assets/images/mansion-exterior.jpg',
    fountain: '/assets/images/fountain.png',
    statuePreview: '/assets/images/statue-preview.jpg',
    aboutPortrait: '/assets/images/about-portrait.jpg',
    libraryBackground: '/assets/images/library-background.jpg',
    experienceBackground: '/assets/images/experience-background.jpg',
    contactRoom: '/assets/images/contact-room.jpg',
    technologyRoom: '/assets/images/technology-room.jpg',
  },
  models: {
    manifestUrl: '/assets/models/manifest.json',
    mansion: '/assets/models/mansion.glb',
    statue: '/assets/models/sandeep-statue.glb',
    fountain: '/assets/models/fountain.glb',
    cars: {
      car01: '/assets/models/cars/car-01.glb',
      car02: '/assets/models/cars/car-02.glb',
    },
    bikes: {
      bike01: '/assets/models/bikes/bike-01.glb',
    },
  },
  projects: {
    project01: '/assets/projects/project-01.jpg',
    project02: '/assets/projects/project-02.jpg',
    project03: '/assets/projects/project-03.jpg',
  },
  icons: {
    crest: '/assets/icons/crest.svg',
  },
} as const;

export interface ModelManifest {
  mansion: boolean;
  statue: boolean;
  fountain: boolean;
  cars: Record<string, boolean>;
  bikes: Record<string, boolean>;
}
