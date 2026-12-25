'use client';
import { getPavilionPalette } from './palette';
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

const SCENIC_SRC = '/assets/images/themes/botanica-pavilion.jpg';

export function PavilionCover({ data, isOpened, handleOpen, tamu, imgSampul, colorVariant }) {
  return (
    <ScenicParallaxCover
      themeId="pavilion"
      data={data}
      isOpened={isOpened}
      handleOpen={handleOpen}
      tamu={tamu}
      imgSampul={imgSampul}
      colorVariant={colorVariant}
      palette={getPavilionPalette(colorVariant)}
      scenicSrc={SCENIC_SRC}
      archStyle="pavilion"
      layers={3}
      tierLabel="BOTANICA PAVILION · 3-LAYER CONSERVATORY"
    />
  );
}

export function PavilionHero({ data, imgSampul, colorVariant }) {
  return (
    <ScenicParallaxHero
      themeId="pavilion"
      data={data}
      imgSampul={imgSampul}
      colorVariant={colorVariant}
      palette={getPavilionPalette(colorVariant)}
      scenicSrc={SCENIC_SRC}
      archStyle="pavilion"
      layers={3}
      scenicCaption="Botanica Pavilion Conservatory"
    />
  );
}

export function PavilionCouple({ data, colorVariant }) {
  return (
    <ScenicCoupleSection
      themeId="pavilion"
      data={data}
      colorVariant={colorVariant}
      palette={getPavilionPalette(colorVariant)}
      archStyle="pavilion"
    />
  );
}

export function PavilionLoveStory({ data, colorVariant }) {
  return <ScenicLoveStorySection data={data} palette={getPavilionPalette(colorVariant)} />;
}

export function PavilionEvent({ data, timeLeft, colorVariant }) {
  return <ScenicEventSection data={data} timeLeft={timeLeft} palette={getPavilionPalette(colorVariant)} />;
}

export function PavilionGallery({ data, colorVariant }) {
  return <ScenicGallerySection data={data} palette={getPavilionPalette(colorVariant)} />;
}

export function PavilionGift({ data, colorVariant }) {
  return <ScenicGiftSection themeId="pavilion" data={data} palette={getPavilionPalette(colorVariant)} />;
}

export function PavilionFloatingNav({ isOpened, colorVariant }) {
  return <ScenicFloatingNav isOpened={isOpened} palette={getPavilionPalette(colorVariant)} />;
}
