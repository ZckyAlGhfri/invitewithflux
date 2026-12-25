'use client';
import { getDewataPalette } from './palette';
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

const SCENIC_SRC = '/assets/images/themes/tirta-dewata.jpg';

export function DewataCover({ data, isOpened, handleOpen, tamu, imgSampul, colorVariant }) {
  return (
    <ScenicParallaxCover
      themeId="dewata"
      data={data}
      isOpened={isOpened}
      handleOpen={handleOpen}
      tamu={tamu}
      imgSampul={imgSampul}
      colorVariant={colorVariant}
      palette={getDewataPalette(colorVariant)}
      scenicSrc={SCENIC_SRC}
      archStyle="dewata"
      layers={4}
      tierLabel="TIRTA DEWATA · 4-LAYER DIORAMA"
    />
  );
}

export function DewataHero({ data, imgSampul, colorVariant }) {
  return (
    <ScenicParallaxHero
      themeId="dewata"
      data={data}
      imgSampul={imgSampul}
      colorVariant={colorVariant}
      palette={getDewataPalette(colorVariant)}
      scenicSrc={SCENIC_SRC}
      archStyle="dewata"
      layers={4}
      scenicCaption="Tirta Dewata Sanctuary"
    />
  );
}

export function DewataCouple({ data, colorVariant }) {
  return (
    <ScenicCoupleSection
      themeId="dewata"
      data={data}
      colorVariant={colorVariant}
      palette={getDewataPalette(colorVariant)}
      archStyle="dewata"
    />
  );
}

export function DewataLoveStory({ data, colorVariant }) {
  return <ScenicLoveStorySection data={data} palette={getDewataPalette(colorVariant)} />;
}

export function DewataEvent({ data, timeLeft, colorVariant }) {
  return <ScenicEventSection data={data} timeLeft={timeLeft} palette={getDewataPalette(colorVariant)} />;
}

export function DewataGallery({ data, colorVariant }) {
  return <ScenicGallerySection data={data} palette={getDewataPalette(colorVariant)} />;
}

export function DewataGift({ data, colorVariant }) {
  return <ScenicGiftSection themeId="dewata" data={data} palette={getDewataPalette(colorVariant)} />;
}

export function DewataFloatingNav({ isOpened, colorVariant }) {
  return <ScenicFloatingNav isOpened={isOpened} palette={getDewataPalette(colorVariant)} />;
}
