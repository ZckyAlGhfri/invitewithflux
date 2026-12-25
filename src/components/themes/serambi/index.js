'use client';
import { getSerambiPalette } from './palette';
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

const SCENIC_SRC = '/assets/images/themes/serambi-courtyard.jpg';

export function SerambiCover({ data, isOpened, handleOpen, tamu, imgSampul, colorVariant }) {
  return (
    <ScenicParallaxCover
      themeId="serambi"
      data={data}
      isOpened={isOpened}
      handleOpen={handleOpen}
      tamu={tamu}
      imgSampul={imgSampul}
      colorVariant={colorVariant}
      palette={getSerambiPalette(colorVariant)}
      scenicSrc={SCENIC_SRC}
      archStyle="serambi"
      layers={2}
      tierLabel="SERAMBI COURTYARD · 2-LAYER SCENIC"
    />
  );
}

export function SerambiHero({ data, imgSampul, colorVariant }) {
  return (
    <ScenicParallaxHero
      themeId="serambi"
      data={data}
      imgSampul={imgSampul}
      colorVariant={colorVariant}
      palette={getSerambiPalette(colorVariant)}
      scenicSrc={SCENIC_SRC}
      archStyle="serambi"
      layers={2}
      scenicCaption="Serambi Courtyard"
    />
  );
}

export function SerambiCouple({ data, colorVariant }) {
  return (
    <ScenicCoupleSection
      themeId="serambi"
      data={data}
      colorVariant={colorVariant}
      palette={getSerambiPalette(colorVariant)}
      archStyle="serambi"
    />
  );
}

export function SerambiLoveStory({ data, colorVariant }) {
  return <ScenicLoveStorySection data={data} palette={getSerambiPalette(colorVariant)} />;
}

export function SerambiEvent({ data, timeLeft, colorVariant }) {
  return <ScenicEventSection data={data} timeLeft={timeLeft} palette={getSerambiPalette(colorVariant)} />;
}

export function SerambiGallery({ data, colorVariant }) {
  return <ScenicGallerySection data={data} palette={getSerambiPalette(colorVariant)} />;
}

export function SerambiGift({ data, colorVariant }) {
  return <ScenicGiftSection themeId="serambi" data={data} palette={getSerambiPalette(colorVariant)} />;
}

export function SerambiFloatingNav({ isOpened, colorVariant }) {
  return <ScenicFloatingNav isOpened={isOpened} palette={getSerambiPalette(colorVariant)} />;
}
