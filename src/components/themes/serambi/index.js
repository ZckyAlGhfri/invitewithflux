'use client';

export { getSerambiPalette } from './palette';
import {
  ScenicStageHero,
  ScenicCoupleSection,
  ScenicLoveStorySection,
  ScenicEventSection,
  ScenicGallerySection,
  ScenicGiftSection,
  ScenicFloatingNavSection,
} from '@/components/themes/scenic';

export const SerambiCover = (props) => <ScenicStageHero themeId="serambi" {...props} />;
export const SerambiHero = (props) => <ScenicStageHero themeId="serambi" isOpened introDone introInstant {...props} />;
export const SerambiCouple = (props) => <ScenicCoupleSection themeId="serambi" {...props} />;
export const SerambiLoveStory = (props) => <ScenicLoveStorySection themeId="serambi" {...props} />;
export const SerambiEvent = (props) => <ScenicEventSection themeId="serambi" {...props} />;
export const SerambiGallery = (props) => <ScenicGallerySection themeId="serambi" {...props} />;
export const SerambiGift = (props) => <ScenicGiftSection themeId="serambi" {...props} />;
export const SerambiFloatingNav = ({ isOpened, colorVariant }) => (
  <ScenicFloatingNavSection themeId="serambi" visible={isOpened} colorVariant={colorVariant} />
);
