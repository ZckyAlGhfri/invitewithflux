'use client';

export { getNabawiPalette } from './palette';
import {
  ScenicStageHero,
  ScenicCoupleSection,
  ScenicLoveStorySection,
  ScenicEventSection,
  ScenicGallerySection,
  ScenicGiftSection,
  ScenicFloatingNavSection,
} from '@/components/themes/scenic';

export const NabawiCover = (props) => <ScenicStageHero themeId="nabawi" {...props} />;
export const NabawiHero = (props) => <ScenicStageHero themeId="nabawi" isOpened introDone introInstant {...props} />;
export const NabawiCouple = (props) => <ScenicCoupleSection themeId="nabawi" {...props} />;
export const NabawiLoveStory = (props) => <ScenicLoveStorySection themeId="nabawi" {...props} />;
export const NabawiEvent = (props) => <ScenicEventSection themeId="nabawi" {...props} />;
export const NabawiGallery = (props) => <ScenicGallerySection themeId="nabawi" {...props} />;
export const NabawiGift = (props) => <ScenicGiftSection themeId="nabawi" {...props} />;
export const NabawiFloatingNav = ({ isOpened, colorVariant }) => (
  <ScenicFloatingNavSection themeId="nabawi" visible={isOpened} colorVariant={colorVariant} />
);
