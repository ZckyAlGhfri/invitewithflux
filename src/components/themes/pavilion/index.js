'use client';

export { getPavilionPalette } from './palette';
import {
  ScenicStageHero,
  ScenicCoupleSection,
  ScenicLoveStorySection,
  ScenicEventSection,
  ScenicGallerySection,
  ScenicGiftSection,
  ScenicFloatingNavSection,
} from '@/components/themes/scenic';

export const PavilionCover = (props) => <ScenicStageHero themeId="pavilion" {...props} />;
export const PavilionHero = (props) => <ScenicStageHero themeId="pavilion" isOpened introDone introInstant {...props} />;
export const PavilionCouple = (props) => <ScenicCoupleSection themeId="pavilion" {...props} />;
export const PavilionLoveStory = (props) => <ScenicLoveStorySection themeId="pavilion" {...props} />;
export const PavilionEvent = (props) => <ScenicEventSection themeId="pavilion" {...props} />;
export const PavilionGallery = (props) => <ScenicGallerySection themeId="pavilion" {...props} />;
export const PavilionGift = (props) => <ScenicGiftSection themeId="pavilion" {...props} />;
export const PavilionFloatingNav = ({ isOpened, colorVariant }) => (
  <ScenicFloatingNavSection themeId="pavilion" visible={isOpened} colorVariant={colorVariant} />
);
