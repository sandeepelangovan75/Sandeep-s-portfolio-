# THE WORLD OF SANDEEP — Asset Replacement Guide

Replace any file below using the **exact same filename**—no code changes required.

## Images (`public/assets/images/`)

| Filename | Purpose | Recommended Dimensions | Aspect Ratio | Format |
| :--- | :--- | :--- | :--- | :--- |
| `mansion-exterior.jpg` | Estate reference & fallback backdrop | `1920 × 1080` | `16:9` | JPG / WebP |
| `fountain.png` | Fountain visual preview / texture reference | `1024 × 1024` | `1:1` | PNG |
| `statue-preview.jpg` | Statue showcase preview / fallback | `1080 × 1350` | `4:5` | JPG / WebP |
| `about-portrait.jpg` | Personal Gallery framed portrait & Computer 01 ID photo | `1200 × 1500` | `4:5` | JPG / WebP |
| `library-background.jpg` | Royal Library visual backdrop | `1920 × 1080` | `16:9` | JPG / WebP |
| `experience-background.jpg` | Achievement Gallery visual backdrop | `1920 × 1080` | `16:9` | JPG / WebP |
| `contact-room.jpg` | Command Chamber / Contact preview backdrop | `1920 × 1080` | `16:9` | JPG / WebP |
| `technology-room.jpg` | Command Chamber reference & fallback | `1920 × 1080` | `16:9` | JPG / WebP |

## Project Screenshots (`public/assets/projects/`)

| Filename | Purpose | Recommended Dimensions | Aspect Ratio |
| :--- | :--- | :--- | :--- |
| `project-01.jpg` | Project 01 cover & detail screenshot | `1600 × 1200` | `4:3` |
| `project-02.jpg` | Project 02 cover & detail screenshot | `1600 × 1200` | `4:3` |
| `project-03.jpg` | Project 03 cover & detail screenshot | `1600 × 1200` | `4:3` |

Add `project-04.jpg`, `project-05.jpg`, etc., and reference them in `src/config/assets.ts` or `src/data/projects.ts`.

## 3D Models (`public/assets/models/`)

Supported format: **GLB (Binary glTF 2.0)**, Draco-compressed recommended (< 5 MB per model), Y-up, meters scale, bottom-center origin `(0, 0, 0)`.

| Path | Purpose |
| :--- | :--- |
| `models/mansion.glb` | Custom luxury mansion exterior |
| `models/sandeep-statue.glb` | Custom central statue of Sandeep |
| `models/fountain.glb` | Custom courtyard fountain |
| `models/cars/car-01.glb` | Completed major project vehicle 1 |
| `models/cars/car-02.glb` | Completed major project vehicle 2 |
| `models/bikes/bike-01.glb` | Smaller tool/experiment motorcycle 1 |

To activate a dropped-in `.glb` file without touching code, set its flag to `true` inside `public/assets/models/manifest.json` (for example `"statue": true`, or `"cars": { "car-01": true }`). Until enabled, the procedural luxury 3D models render automatically with zero network 404 errors.
