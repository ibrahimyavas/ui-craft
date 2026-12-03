// Ported from MyUILibrary (types) onto kit tokens.
import * as React from "react";

export type BackgroundId =
  | 'ascii-tiles'
  | 'ascii-waves'
  | 'aurora-beam'
  | 'aurora-blur'
  | 'chroma-waves'
  | 'dither-wave'
  | 'mosaic'
  | 'vortex'
  | 'warp-twister'
  | 'watercolor'
  | 'minimal-dark-canvas'
  | 'spotlight-vignette'
  | 'pastel-sunset-mesh'
  | 'pastel-grid-mesh';

export interface BaseBackgroundProps {
  className?: string;
  speed?: number;
  interactive?: boolean;
  opacity?: number;
  children?: React.ReactNode;
}

export interface AsciiTilesProps extends BaseBackgroundProps {
  tileSize?: number;
  aberration?: boolean;
  glowIntensity?: number;
}

export interface AsciiWavesProps extends BaseBackgroundProps {
  charset?: string;
  waveSpeed?: number;
  density?: number;
  colorMode?: 'monochrome' | 'emerald' | 'cyan' | 'amber';
}

export interface AuroraBeamProps extends BaseBackgroundProps {
  colors?: string[];
  beamCount?: number;
  glowStrength?: number;
}

export interface AuroraBlurProps extends BaseBackgroundProps {
  blurAmount?: number;
  primaryColor?: string;
  secondaryColor?: string;
  accentColor?: string;
}

export interface ChromaWavesProps extends BaseBackgroundProps {
  waveCount?: number;
  grainIntensity?: number;
  chromaTone?: 'silver' | 'violet-silk' | 'emerald-sheen' | 'cyan-ice';
}

export interface DitherWaveProps extends BaseBackgroundProps {
  pixelScale?: number;
  colorMode?: 'electric-blue' | 'cyber-purple' | 'matrix-green' | 'monochrome';
  ditherType?: 'bayer4' | 'bayer8';
}

export interface MosaicProps extends BaseBackgroundProps {
  pixelSize?: number;
  columnWidth?: number;
  colorMode?: 'silver-chroma' | 'bronze-amber' | 'neon-cyan' | 'monochrome';
  gridOpacity?: number;
}

export interface VortexProps extends BaseBackgroundProps {
  ringCount?: number;
  pointsPerRing?: number;
  color?: string;
  depth?: number;
}

export interface WarpTwisterProps extends BaseBackgroundProps {
  streakCount?: number;
  twistStrength?: number;
  coreColor?: string;
}

export interface WatercolorProps extends BaseBackgroundProps {
  turbulence?: number;
  contrast?: number;
  inverted?: boolean;
}

export interface MinimalDarkCanvasProps extends BaseBackgroundProps {
  tint?: 'pure-black' | 'charcoal' | 'deep-navy' | 'dark-slate';
  showNoise?: boolean;
  showFlashlight?: boolean;
}

export interface SpotlightVignetteProps extends BaseBackgroundProps {
  spotlightColor?: string;
  vignetteColor?: string;
  intensity?: number;
  glowRadius?: number;
  animated?: boolean;
}

export interface PastelSunsetMeshProps extends BaseBackgroundProps {
  leftColor?: string;
  middleColor?: string;
  rightColor?: string;
  animated?: boolean;
  flowSpeed?: number;
}

export interface PastelGridMeshProps extends BaseBackgroundProps {
  gridSize?: number;
  gridColor?: string;
  primaryAura?: string;
  secondaryAura?: string;
  perspective?: boolean;
}
