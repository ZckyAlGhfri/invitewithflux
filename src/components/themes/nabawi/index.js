'use client';

export { getNabawiPalette } from './palette';
export { NabawiStageHero } from './NabawiStageHero';
export {
  NabawiCoupleSection,
  NabawiEventSection,
  NabawiLoveStorySection,
  NabawiGallerySection,
  NabawiGiftSection,
  NabawiClosingSection,
  NabawiFloatingNavSection,
} from './NabawiSections';

import { NabawiStageHero } from './NabawiStageHero';
import {
  NabawiCoupleSection,
  NabawiEventSection,
  NabawiLoveStorySection,
  NabawiGallerySection,
  NabawiGiftSection,
  NabawiFloatingNavSection,
} from './NabawiSections';

export const NabawiCover = (props) => <NabawiStageHero {...props} />;
export const NabawiHero = (props) => <NabawiStageHero isOpened introDone introInstant {...props} />;
export const NabawiCouple = (props) => <NabawiCoupleSection {...props} />;
export const NabawiLoveStory = (props) => <NabawiLoveStorySection {...props} />;
export const NabawiEvent = (props) => <NabawiEventSection {...props} />;
export const NabawiGallery = (props) => <NabawiGallerySection {...props} />;
export const NabawiGift = (props) => <NabawiGiftSection {...props} />;
export const NabawiFloatingNav = ({ isOpened, colorVariant }) => (
  <NabawiFloatingNavSection visible={isOpened} colorVariant={colorVariant} />
);
