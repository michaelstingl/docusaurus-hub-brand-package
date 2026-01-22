/**
 * CSS generation utilities for brand packages
 */
import type { BrandConfig, ColorVariants } from './types';
/**
 * Convert hex color to HSL values
 */
export declare function hexToHsl(hex: string): [number, number, number];
/**
 * Convert HSL values to hex color
 */
export declare function hslToHex(h: number, s: number, l: number): string;
/**
 * Generate Infima color variants from a base color
 */
export declare function generateColorVariants(hex: string): ColorVariants;
/**
 * Generate Google Fonts import URL
 */
export declare function generateGoogleFontsUrl(config: BrandConfig): string;
/**
 * Generate complete CSS from brand configuration
 */
export declare function generateBrandCss(config: BrandConfig): string;
