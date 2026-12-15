export const VIDEO_URLS = {
  heroBg:
    "https://res.cloudinary.com/qtenkwoa/video/upload/f_auto,q_auto:best/v1797362372/wedding-flora/videos/hero-bg.mp4",
  introExperiment:
    "https://res.cloudinary.com/qtenkwoa/video/upload/f_auto,q_auto:best/v1797362466/wedding-flora/videos/intro-experiment.mp4",
  reelExperiment:
    "https://res.cloudinary.com/qtenkwoa/video/upload/f_auto,q_auto:best/v1797362398/wedding-flora/videos/reel-experiment.mp4",
  reel1:
    "https://res.cloudinary.com/qtenkwoa/video/upload/f_auto,q_auto:best/v1797362353/wedding-flora/videos/reel-1.mp4",
  reel2:
    "https://res.cloudinary.com/qtenkwoa/video/upload/f_auto,q_auto:best/v1797362357/wedding-flora/videos/reel-2.mp4",
  reel3:
    "https://res.cloudinary.com/qtenkwoa/video/upload/f_auto,q_auto:best/v1797362361/wedding-flora/videos/reel-3.mp4",
} as const;

const LOCAL_VIDEO_TO_CDN: Record<string, string> = {
  "/videos/hero-bg.mp4": VIDEO_URLS.heroBg,
  "/videos/intro-experiment.mp4": VIDEO_URLS.introExperiment,
  "/videos/reel-experiment.mp4": VIDEO_URLS.reelExperiment,
  "/videos/reel-1.mp4": VIDEO_URLS.reel1,
  "/videos/reel-2.mp4": VIDEO_URLS.reel2,
  "/videos/reel-3.mp4": VIDEO_URLS.reel3,
};

export function resolveVideoUrl(src: string): string {
  return LOCAL_VIDEO_TO_CDN[src] ?? src;
}
