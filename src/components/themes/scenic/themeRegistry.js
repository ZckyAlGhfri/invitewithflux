import { getSerambiPalette } from '@/components/themes/serambi/palette';
import { getNabawiPalette } from '@/components/themes/nabawi/palette';
import { getPavilionPalette } from '@/components/themes/pavilion/palette';
import { getMahligaiPalette } from '@/components/themes/mahligai/palette';
import { getDewataPalette } from '@/components/themes/dewata/palette';
import { getChateauPalette } from '@/components/themes/chateau/palette';

export const SCENIC_THEME_IDS = ['serambi', 'nabawi', 'pavilion', 'mahligai', 'dewata', 'chateau'];

export function isScenicTheme(themeId) {
  return SCENIC_THEME_IDS.includes(themeId);
}

/**
 * Central declarative registry for all 6 multi-layer Scenic Diorama themes.
 * Keeps per-theme visual signatures, WebP assets, focal positioning, and timings synchronized without drift.
 */
export const SCENIC_THEME_REGISTRY = {
  serambi: {
    id: 'serambi',
    name: 'Serambi Courtyard',
    layers: 2,
    introDurationMs: 3900,
    floralOrientation: 'top-left',
    dividerStyle: 'lattice',
    cardShape: 'veranda',
    heroAssets: {
      sky: '/assets/images/themes/serambi/sky.webp',
      doorLeft: '/assets/images/themes/serambi/door-left.webp',
      doorRight: '/assets/images/themes/serambi/door-right.webp',
      mid: null,
      horizon: '/assets/images/themes/serambi/courtyard-arch.webp',
      focal: '/assets/images/themes/serambi/courtyard-arch.webp',
      floral: '/assets/images/themes/serambi/floral-corner.webp',
    },
    focalAlt: 'Ilustrasi Pendopo Lengkung Serambi Courtyard',
    focalBottomClass: 'bottom-[54px] sm:bottom-[62px]',
    focalImgClass:
      'w-[96%] max-w-[520px] sm:max-w-[660px] lg:max-w-[760px] xl:max-w-[820px] h-auto max-h-[38dvh] sm:max-h-[42dvh] lg:max-h-[45dvh] object-contain object-bottom drop-shadow-[0_14px_26px_rgba(24,14,8,0.28)]',
    focalMask: 'linear-gradient(to bottom, #000 0%, #000 84%, rgba(0,0,0,0.45) 94%, transparent 100%)',
    midClass: '',
    closingFocalClass: 'w-[90%] max-w-[460px] sm:max-w-[560px] h-auto max-h-[210px] sm:max-h-[250px] object-contain object-bottom opacity-90',
    closingHorizonOpacity: 'opacity-[0.22]',
    timings: {
      door: 'transform 1550ms cubic-bezier(0.22, 1, 0.36, 1), opacity 500ms ease 1100ms',
      mid: 'none',
      focal: 'transform 2600ms cubic-bezier(0.18, 0.72, 0.2, 1) 450ms',
      floral: 'transform 2400ms cubic-bezier(0.18, 0.72, 0.2, 1) 1050ms',
      skyFeature: 'opacity 1300ms ease-out 2000ms, transform 1300ms ease-out 2000ms',
      names: 'opacity 1200ms ease-out 2550ms, transform 1200ms ease-out 2550ms',
    },
    getPalette: getSerambiPalette,
  },

  nabawi: {
    id: 'nabawi',
    name: 'Sakinah Nabawi',
    layers: 3,
    introDurationMs: 4400,
    floralOrientation: 'top-left',
    dividerStyle: 'arabesque',
    cardShape: 'pointed',
    heroAssets: {
      sky: '/assets/images/themes/nabawi/sky.webp',
      doorLeft: '/assets/images/themes/nabawi/door-left.webp',
      doorRight: '/assets/images/themes/nabawi/door-right.webp',
      mid: '/assets/images/themes/nabawi/colonnade-mid.webp',
      horizon: '/assets/images/themes/nabawi/colonnade-horizon.webp',
      focal: '/assets/images/themes/nabawi/mosque-dome.webp',
      floral: '/assets/images/themes/nabawi/floral-corner.webp',
    },
    focalAlt: 'Ilustrasi Kubah & Gerbang Marmer Sakinah Nabawi',
    focalBottomClass: 'bottom-[58px] sm:bottom-[64px]',
    focalImgClass:
      'w-[96%] max-w-[520px] sm:max-w-[660px] lg:max-w-[760px] xl:max-w-[820px] h-auto max-h-[38dvh] sm:max-h-[42dvh] lg:max-h-[45dvh] object-contain object-bottom drop-shadow-[0_14px_28px_rgba(12,24,18,0.32)]',
    focalMask: 'linear-gradient(to bottom, #000 0%, #000 88%, rgba(0,0,0,0.45) 96%, transparent 100%)',
    midClass: 'w-full h-[28dvh] sm:h-[34dvh] lg:h-[38dvh] object-cover object-bottom opacity-90',
    closingFocalClass: 'w-[90%] max-w-[460px] sm:max-w-[560px] h-auto max-h-[210px] sm:max-h-[250px] object-contain object-bottom opacity-90',
    closingHorizonOpacity: 'opacity-55',
    timings: {
      door: 'transform 1650ms cubic-bezier(0.22, 1, 0.36, 1), opacity 550ms ease 1180ms',
      mid: 'transform 2600ms cubic-bezier(0.2, 0.7, 0.2, 1) 280ms, opacity 1200ms ease 220ms',
      focal: 'transform 2950ms cubic-bezier(0.2, 0.7, 0.2, 1) 650ms',
      floral: 'transform 2550ms cubic-bezier(0.2, 0.7, 0.2, 1) 1250ms',
      skyFeature: 'opacity 1350ms ease-out 2300ms, transform 1350ms ease-out 2300ms',
      names: 'opacity 1200ms ease-out 3050ms, transform 1200ms ease-out 3050ms',
    },
    getPalette: getNabawiPalette,
  },

  pavilion: {
    id: 'pavilion',
    name: 'Botanica Pavilion',
    layers: 3,
    introDurationMs: 4400,
    floralOrientation: 'top-left',
    dividerStyle: 'trellis',
    cardShape: 'arch',
    heroAssets: {
      sky: '/assets/images/themes/pavilion/sky.webp',
      doorLeft: '/assets/images/themes/pavilion/door-left.webp',
      doorRight: '/assets/images/themes/pavilion/door-right.webp',
      mid: '/assets/images/themes/pavilion/garden-mid.webp',
      horizon: '/assets/images/themes/pavilion/garden-horizon.webp',
      focal: '/assets/images/themes/pavilion/glasshouse.webp',
      floral: '/assets/images/themes/pavilion/floral-corner.webp',
    },
    focalAlt: 'Ilustrasi Konservatori Kaca Botanica Pavilion',
    focalBottomClass: 'bottom-[60px] sm:bottom-[68px]',
    focalImgClass:
      'w-[96%] max-w-[520px] sm:max-w-[650px] lg:max-w-[750px] xl:max-w-[810px] h-auto max-h-[38dvh] sm:max-h-[42dvh] lg:max-h-[45dvh] object-contain object-bottom drop-shadow-[0_14px_26px_rgba(18,30,20,0.28)]',
    focalMask: 'linear-gradient(to bottom, #000 0%, #000 84%, rgba(0,0,0,0.45) 95%, transparent 100%)',
    midClass: 'w-full h-[30dvh] sm:h-[36dvh] lg:h-[40dvh] object-cover object-bottom opacity-92',
    closingFocalClass: 'w-[90%] max-w-[460px] sm:max-w-[560px] h-auto max-h-[210px] sm:max-h-[250px] object-contain object-bottom opacity-90',
    closingHorizonOpacity: 'opacity-55',
    timings: {
      door: 'transform 1650ms cubic-bezier(0.22, 1, 0.36, 1), opacity 550ms ease 1180ms',
      mid: 'transform 2600ms cubic-bezier(0.2, 0.7, 0.2, 1) 280ms, opacity 1200ms ease 220ms',
      focal: 'transform 2950ms cubic-bezier(0.2, 0.7, 0.2, 1) 650ms',
      floral: 'transform 2550ms cubic-bezier(0.2, 0.7, 0.2, 1) 1250ms',
      skyFeature: 'opacity 1350ms ease-out 2300ms, transform 1350ms ease-out 2300ms',
      names: 'opacity 1200ms ease-out 3050ms, transform 1200ms ease-out 3050ms',
    },
    getPalette: getPavilionPalette,
  },

  mahligai: {
    id: 'mahligai',
    name: 'Mahligai Nusantara',
    layers: 4,
    introDurationMs: 4900,
    floralOrientation: 'bottom-left',
    dividerStyle: 'songket',
    cardShape: 'arch',
    heroAssets: {
      sky: '/assets/images/themes/mahligai/sky.webp',
      doorLeft: '/assets/images/themes/mahligai/door-left.webp',
      doorRight: '/assets/images/themes/mahligai/door-right.webp',
      mid: '/assets/images/themes/mahligai/mountain.webp',
      horizon: '/assets/images/themes/mahligai/mountain-horizon.webp',
      focal: '/assets/images/themes/mahligai/rumah-gadang.webp',
      floral: '/assets/images/themes/mahligai/floral-corner.webp',
    },
    focalAlt: 'Ilustrasi Rumah Gadang Mahligai Nusantara',
    focalBottomClass: 'bottom-[64px] sm:bottom-[70px]',
    focalImgClass:
      'w-[95%] max-w-[500px] sm:max-w-[620px] lg:max-w-[720px] xl:max-w-[790px] h-auto max-h-[38dvh] sm:max-h-[42dvh] lg:max-h-[45dvh] object-contain object-bottom drop-shadow-[0_14px_28px_rgba(12,6,4,0.34)]',
    focalMask: 'none',
    midClass: 'w-full h-[30dvh] sm:h-[36dvh] lg:h-[40dvh] object-cover object-bottom opacity-95',
    closingFocalClass: 'w-[88%] max-w-[440px] sm:max-w-[540px] h-auto max-h-[210px] sm:max-h-[250px] object-contain object-bottom opacity-90',
    closingHorizonOpacity: 'opacity-60',
    timings: {
      door: 'transform 1700ms cubic-bezier(0.22, 1, 0.36, 1), opacity 550ms ease 1250ms',
      mid: 'transform 2800ms cubic-bezier(0.2, 0.7, 0.2, 1) 300ms, opacity 1200ms ease 250ms',
      focal: 'transform 3200ms cubic-bezier(0.2, 0.7, 0.2, 1) 750ms',
      floral: 'transform 2800ms cubic-bezier(0.2, 0.7, 0.2, 1) 1400ms',
      skyFeature: 'opacity 1400ms ease-out 2600ms, transform 1400ms ease-out 2600ms',
      names: 'opacity 1200ms ease-out 3500ms, transform 1200ms ease-out 3500ms',
    },
    getPalette: getMahligaiPalette,
  },

  dewata: {
    id: 'dewata',
    name: 'Tirta Dewata',
    layers: 4,
    introDurationMs: 4900,
    floralOrientation: 'top-left',
    dividerStyle: 'temple',
    cardShape: 'pediment',
    heroAssets: {
      sky: '/assets/images/themes/dewata/sky.webp',
      doorLeft: '/assets/images/themes/dewata/door-left.webp',
      doorRight: '/assets/images/themes/dewata/door-right.webp',
      mid: '/assets/images/themes/dewata/volcano-mid.webp',
      horizon: '/assets/images/themes/dewata/volcano-horizon.webp',
      focal: '/assets/images/themes/dewata/pura-palace.webp',
      floral: '/assets/images/themes/dewata/floral-corner.webp',
    },
    focalAlt: 'Ilustrasi Pura Candi Bentar & Kolam Teratai Tirta Dewata',
    focalBottomClass: 'bottom-[50px] sm:bottom-[58px]',
    focalImgClass:
      'w-[96%] max-w-[530px] sm:max-w-[660px] lg:max-w-[770px] xl:max-w-[830px] h-auto max-h-[39dvh] sm:max-h-[43dvh] lg:max-h-[46dvh] object-contain object-bottom drop-shadow-[0_14px_28px_rgba(12,16,24,0.34)]',
    focalMask: 'linear-gradient(to bottom, #000 0%, #000 76%, rgba(0,0,0,0.42) 92%, transparent 100%)',
    midClass: 'w-full h-[32dvh] sm:h-[38dvh] lg:h-[42dvh] object-cover object-bottom opacity-95',
    closingFocalClass: 'w-[90%] max-w-[460px] sm:max-w-[560px] h-auto max-h-[210px] sm:max-h-[250px] object-contain object-bottom opacity-90',
    closingHorizonOpacity: 'opacity-60',
    timings: {
      door: 'transform 1700ms cubic-bezier(0.22, 1, 0.36, 1), opacity 550ms ease 1250ms',
      mid: 'transform 2800ms cubic-bezier(0.2, 0.7, 0.2, 1) 300ms, opacity 1200ms ease 250ms',
      focal: 'transform 3200ms cubic-bezier(0.2, 0.7, 0.2, 1) 750ms',
      floral: 'transform 2800ms cubic-bezier(0.2, 0.7, 0.2, 1) 1400ms',
      skyFeature: 'opacity 1400ms ease-out 2600ms, transform 1400ms ease-out 2600ms',
      names: 'opacity 1200ms ease-out 3500ms, transform 1200ms ease-out 3500ms',
    },
    getPalette: getDewataPalette,
  },

  chateau: {
    id: 'chateau',
    name: 'Imperial Chateau',
    layers: 4,
    introDurationMs: 4900,
    floralOrientation: 'top-left',
    dividerStyle: 'laurel',
    cardShape: 'pediment',
    heroAssets: {
      sky: '/assets/images/themes/chateau/sky.webp',
      doorLeft: '/assets/images/themes/chateau/door-left.webp',
      doorRight: '/assets/images/themes/chateau/door-right.webp',
      mid: '/assets/images/themes/chateau/estate-mid.webp',
      horizon: '/assets/images/themes/chateau/estate-horizon.webp',
      focal: '/assets/images/themes/chateau/chateau-palace.webp',
      floral: '/assets/images/themes/chateau/floral-corner.webp',
    },
    focalAlt: 'Ilustrasi Istana Neoklasik Imperial Chateau',
    focalBottomClass: 'bottom-[58px] sm:bottom-[66px]',
    focalImgClass:
      'w-[96%] max-w-[530px] sm:max-w-[660px] lg:max-w-[770px] xl:max-w-[830px] h-auto max-h-[37dvh] sm:max-h-[41dvh] lg:max-h-[44dvh] object-contain object-bottom drop-shadow-[0_14px_26px_rgba(24,20,16,0.28)]',
    focalMask: 'linear-gradient(to bottom, #000 0%, #000 84%, rgba(0,0,0,0.45) 95%, transparent 100%)',
    midClass: 'w-full h-[30dvh] sm:h-[36dvh] lg:h-[40dvh] object-cover object-bottom opacity-95',
    closingFocalClass: 'w-[90%] max-w-[460px] sm:max-w-[560px] h-auto max-h-[210px] sm:max-h-[250px] object-contain object-bottom opacity-90',
    closingHorizonOpacity: 'opacity-58',
    timings: {
      door: 'transform 1700ms cubic-bezier(0.22, 1, 0.36, 1), opacity 550ms ease 1250ms',
      mid: 'transform 2800ms cubic-bezier(0.2, 0.7, 0.2, 1) 300ms, opacity 1200ms ease 250ms',
      focal: 'transform 3200ms cubic-bezier(0.2, 0.7, 0.2, 1) 750ms',
      floral: 'transform 2800ms cubic-bezier(0.2, 0.7, 0.2, 1) 1400ms',
      skyFeature: 'opacity 1400ms ease-out 2600ms, transform 1400ms ease-out 2600ms',
      names: 'opacity 1200ms ease-out 3500ms, transform 1200ms ease-out 3500ms',
    },
    getPalette: getChateauPalette,
  },
};

export function getScenicConfig(themeId) {
  return SCENIC_THEME_REGISTRY[themeId] || SCENIC_THEME_REGISTRY.mahligai;
}
