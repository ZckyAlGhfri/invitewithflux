'use client';

export { getDewataPalette } from './palette';
import {
  ScenicStageHero,
  ScenicCoupleSection,
  ScenicLoveStorySection,
  ScenicEventSection,
  ScenicGallerySection,
  ScenicGiftSection,
  ScenicFloatingNavSection,
} from '@/components/themes/scenic';

export const DewataCover = (props) => <ScenicStageHero themeId="dewata" {...props} />;
export const DewataHero = (props) => <ScenicStageHero themeId="dewata" isOpened introDone introInstant {...props} />;
export const DewataCouple = (props) => <ScenicCoupleSection themeId="dewata" {...props} />;
export const DewataLoveStory = (props) => <ScenicLoveStorySection themeId="dewata" {...props} />;
export const DewataEvent = (props) => <ScenicEventSection themeId="dewata" {...props} />;
export const DewataGallery = (props) => <ScenicGallerySection themeId="dewata" {...props} />;
export const DewataGift = (props) => <ScenicGiftSection themeId="dewata" {...props} />;
export const DewataFloatingNav = ({ isOpened, colorVariant }) => (
  <ScenicFloatingNavSection themeId="dewata" visible={isOpened} colorVariant={colorVariant} />
);
