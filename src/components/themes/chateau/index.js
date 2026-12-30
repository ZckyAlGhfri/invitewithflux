'use client';

export { getChateauPalette } from './palette';
import {
  ScenicStageHero,
  ScenicCoupleSection,
  ScenicLoveStorySection,
  ScenicEventSection,
  ScenicGallerySection,
  ScenicGiftSection,
  ScenicFloatingNavSection,
} from '@/components/themes/scenic';

export const ChateauCover = (props) => <ScenicStageHero themeId="chateau" {...props} />;
export const ChateauHero = (props) => <ScenicStageHero themeId="chateau" isOpened introDone introInstant {...props} />;
export const ChateauCouple = (props) => <ScenicCoupleSection themeId="chateau" {...props} />;
export const ChateauLoveStory = (props) => <ScenicLoveStorySection themeId="chateau" {...props} />;
export const ChateauEvent = (props) => <ScenicEventSection themeId="chateau" {...props} />;
export const ChateauGallery = (props) => <ScenicGallerySection themeId="chateau" {...props} />;
export const ChateauGift = (props) => <ScenicGiftSection themeId="chateau" {...props} />;
export const ChateauFloatingNav = ({ isOpened, colorVariant }) => (
  <ScenicFloatingNavSection themeId="chateau" visible={isOpened} colorVariant={colorVariant} />
);
