'use client';
import { getNabawiPalette } from './palette';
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

const SCENIC_SRC = '/assets/images/themes/sakinah-nabawi.jpg';

export function NabawiCover({ data, isOpened, handleOpen, tamu, imgSampul, colorVariant }) {
  return (
    <ScenicParallaxCover
      themeId="nabawi"
      data={data}
      isOpened={isOpened}
      handleOpen={handleOpen}
      tamu={tamu}
      imgSampul={imgSampul}
      colorVariant={colorVariant}
      palette={getNabawiPalette(colorVariant)}
      scenicSrc={SCENIC_SRC}
      archStyle="nabawi"
      layers={3}
      tierLabel="SAKINAH NABAWI · 3-LAYER GATE"
    />
  );
}

export function NabawiHero({ data, imgSampul, colorVariant }) {
  return (
    <ScenicParallaxHero
      themeId="nabawi"
      data={data}
      imgSampul={imgSampul}
      colorVariant={colorVariant}
      palette={getNabawiPalette(colorVariant)}
      scenicSrc={SCENIC_SRC}
      archStyle="nabawi"
      layers={3}
      scenicCaption="Sakinah Nabawi Courtyard"
    />
  );
}

export function NabawiCouple({ data, colorVariant }) {
  return (
    <ScenicCoupleSection
      themeId="nabawi"
      data={data}
      colorVariant={colorVariant}
      palette={getNabawiPalette(colorVariant)}
      archStyle="nabawi"
    />
  );
}

export function NabawiLoveStory({ data, colorVariant }) {
  return <ScenicLoveStorySection data={data} palette={getNabawiPalette(colorVariant)} />;
}

export function NabawiEvent({ data, timeLeft, colorVariant }) {
  return <ScenicEventSection data={data} timeLeft={timeLeft} palette={getNabawiPalette(colorVariant)} />;
}

export function NabawiGallery({ data, colorVariant }) {
  return <ScenicGallerySection data={data} palette={getNabawiPalette(colorVariant)} />;
}

export function NabawiGift({ data, colorVariant }) {
  return <ScenicGiftSection themeId="nabawi" data={data} palette={getNabawiPalette(colorVariant)} />;
}

export function NabawiFloatingNav({ isOpened, colorVariant }) {
  return <ScenicFloatingNav isOpened={isOpened} palette={getNabawiPalette(colorVariant)} />;
}
