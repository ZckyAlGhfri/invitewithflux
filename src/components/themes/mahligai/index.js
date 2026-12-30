'use client';

export { getMahligaiPalette } from './palette';
import {
  ScenicArchCard,
  ScenicCornerFlorals,
  ScenicCrest,
  ScenicDivider,
  ScenicPetals,
  ScenicStageHero,
  ScenicCoupleSection,
  ScenicEventSection,
  ScenicLoveStorySection,
  ScenicGallerySection,
  ScenicGiftSection,
  ScenicFloatingNavSection,
} from '@/components/themes/scenic';

export const MahligaiSongketDivider = (props) => <ScenicDivider themeId="mahligai" {...props} />;
export const MahligaiCornerFlorals = (props) => <ScenicCornerFlorals themeId="mahligai" {...props} />;
export const MahligaiArchCard = (props) => <ScenicArchCard themeId="mahligai" {...props} />;
export const MahligaiGonjongCrest = (props) => <ScenicCrest themeId="mahligai" {...props} />;
export const MahligaiPetals = ScenicPetals;
export const MahligaiHeroStage = (props) => <ScenicStageHero themeId="mahligai" {...props} />;
export const MahligaiCouple = (props) => <ScenicCoupleSection themeId="mahligai" {...props} />;
export const MahligaiEvent = (props) => <ScenicEventSection themeId="mahligai" {...props} />;
export const MahligaiLoveStory = (props) => <ScenicLoveStorySection themeId="mahligai" {...props} />;
export const MahligaiGallery = (props) => <ScenicGallerySection themeId="mahligai" {...props} />;
export const MahligaiGift = (props) => <ScenicGiftSection themeId="mahligai" {...props} />;
export const MahligaiFloatingNav = (props) => <ScenicFloatingNavSection themeId="mahligai" {...props} />;
