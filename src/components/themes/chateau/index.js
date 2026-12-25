'use client';
import { getChateauPalette } from './palette';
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

const SCENIC_SRC = '/assets/images/themes/imperial-chateau.jpg';

export function ChateauCover({ data, isOpened, handleOpen, tamu, imgSampul, colorVariant }) {
  return (
    <ScenicParallaxCover
      themeId="chateau"
      data={data}
      isOpened={isOpened}
      handleOpen={handleOpen}
      tamu={tamu}
      imgSampul={imgSampul}
      colorVariant={colorVariant}
      palette={getChateauPalette(colorVariant)}
      scenicSrc={SCENIC_SRC}
      archStyle="chateau"
      layers={4}
      tierLabel="IMPERIAL CHATEAU · 4-LAYER DIORAMA"
    />
  );
}

export function ChateauHero({ data, imgSampul, colorVariant }) {
  return (
    <ScenicParallaxHero
      themeId="chateau"
      data={data}
      imgSampul={imgSampul}
      colorVariant={colorVariant}
      palette={getChateauPalette(colorVariant)}
      scenicSrc={SCENIC_SRC}
      archStyle="chateau"
      layers={4}
      scenicCaption="Imperial Chateau Estate"
    />
  );
}

export function ChateauCouple({ data, colorVariant }) {
  return (
    <ScenicCoupleSection
      themeId="chateau"
      data={data}
      colorVariant={colorVariant}
      palette={getChateauPalette(colorVariant)}
      archStyle="chateau"
    />
  );
}

export function ChateauLoveStory({ data, colorVariant }) {
  return <ScenicLoveStorySection data={data} palette={getChateauPalette(colorVariant)} />;
}

export function ChateauEvent({ data, timeLeft, colorVariant }) {
  return <ScenicEventSection data={data} timeLeft={timeLeft} palette={getChateauPalette(colorVariant)} />;
}

export function ChateauGallery({ data, colorVariant }) {
  return <ScenicGallerySection data={data} palette={getChateauPalette(colorVariant)} />;
}

export function ChateauGift({ data, colorVariant }) {
  return <ScenicGiftSection themeId="chateau" data={data} palette={getChateauPalette(colorVariant)} />;
}

export function ChateauFloatingNav({ isOpened, colorVariant }) {
  return <ScenicFloatingNav isOpened={isOpened} palette={getChateauPalette(colorVariant)} />;
}
