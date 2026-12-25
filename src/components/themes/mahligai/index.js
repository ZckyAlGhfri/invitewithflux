'use client';
import { getMahligaiPalette } from './palette';
import {
  ScenicParallaxCover,
  ScenicParallaxHero,
  ScenicCoupleSection,
  ScenicLoveStorySection,
  ScenicEventSection,
  ScenicGallerySection,
  ScenicGiftSection,
  ScenicFloatingNav,
} from '@/components/themes/ScenicParallaxPrimitives';

const SCENIC_SRC = '/assets/images/themes/mahligai-nusantara.jpg';

export function MahligaiCover({ data, isOpened, handleOpen, tamu, imgSampul, colorVariant }) {
  return (
    <ScenicParallaxCover
      themeId="mahligai"
      data={data}
      isOpened={isOpened}
      handleOpen={handleOpen}
      tamu={tamu}
      imgSampul={imgSampul}
      colorVariant={colorVariant}
      palette={getMahligaiPalette(colorVariant)}
      scenicSrc={SCENIC_SRC}
      archStyle="mahligai"
      layers={4}
      tierLabel="MAHLIGAI NUSANTARA · 4-LAYER DIORAMA"
    />
  );
}

export function MahligaiHero({ data, imgSampul, colorVariant }) {
  return (
    <ScenicParallaxHero
      themeId="mahligai"
      data={data}
      imgSampul={imgSampul}
      colorVariant={colorVariant}
      palette={getMahligaiPalette(colorVariant)}
      scenicSrc={SCENIC_SRC}
      archStyle="mahligai"
      layers={4}
      scenicCaption="Mahligai Nusantara"
    />
  );
}

export function MahligaiCouple({ data, colorVariant }) {
  return (
    <ScenicCoupleSection
      themeId="mahligai"
      data={data}
      colorVariant={colorVariant}
      palette={getMahligaiPalette(colorVariant)}
      archStyle="mahligai"
    />
  );
}

export function MahligaiLoveStory({ data, colorVariant }) {
  return <ScenicLoveStorySection data={data} palette={getMahligaiPalette(colorVariant)} />;
}

export function MahligaiEvent({ data, timeLeft, colorVariant }) {
  return <ScenicEventSection data={data} timeLeft={timeLeft} palette={getMahligaiPalette(colorVariant)} />;
}

export function MahligaiGallery({ data, colorVariant }) {
  return <ScenicGallerySection data={data} palette={getMahligaiPalette(colorVariant)} />;
}

export function MahligaiGift({ data, colorVariant }) {
  return <ScenicGiftSection themeId="mahligai" data={data} palette={getMahligaiPalette(colorVariant)} />;
}

export function MahligaiFloatingNav({ isOpened, colorVariant }) {
  return <ScenicFloatingNav isOpened={isOpened} palette={getMahligaiPalette(colorVariant)} />;
}
