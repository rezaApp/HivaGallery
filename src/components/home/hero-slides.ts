import { existsSync } from "node:fs";
import { join } from "node:path";

export type HeroSlide = {
  key: string;
  image: string;
  portraitImage: string;
};

const PUBLIC_DIR = join(process.cwd(), "public");
// Slide order. Slides 4 and 5 both show a rabbit, so they are kept apart
// (including across the loop wrap-around) by interleaving other slides.
const SLIDE_ORDER = [1, 4, 2, 5, 6, 3, 7, 8, 9, 10];
const DESKTOP_IMAGE_COUNT = 6;

/**
 * Builds the hero slides from the numbered portrait images in
 * `public/images/hero/portrate`. A slide is skipped when its mobile
 * (portrait) image is missing on disk. Only 6 desktop images exist, so
 * slides beyond that cycle back through them.
 */
export function getHeroSlides(): HeroSlide[] {
  const slides: HeroSlide[] = [];
  for (const n of SLIDE_ORDER) {
    const portraitImage = `/images/hero/portrate/${n}.png`;
    if (!existsSync(join(PUBLIC_DIR, portraitImage))) continue;
    slides.push({
      key: `slide${n}`,
      image: `/images/hero/slide-${((n - 1) % DESKTOP_IMAGE_COUNT) + 1}.png`,
      portraitImage,
    });
  }
  return slides;
}
