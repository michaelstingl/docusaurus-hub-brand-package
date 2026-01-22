/**
 * Brand Package Exports
 *
 * Usage:
 *   import { brand, themeConfig, cssPath } from '@scope/docusaurus-brand';
 */
export type { BrandConfig, BrandColors, BrandFonts, BrandFont, BrandFontWithWeights, NavbarStyle, DarkModeStyle, ColorVariants, } from './types';
export { brand } from './brand.config';
export { generateBrandCss, generateColorVariants, generateGoogleFontsUrl, hexToHsl, hslToHex, } from './css-generator';
/**
 * Path to the generated brand CSS file.
 * Use in docusaurus.config.ts:
 *   theme: { customCss: [cssPath, './src/css/custom.css'] }
 */
export declare const cssPath: string;
/**
 * Path to the ColorModeInit client module.
 * Use in docusaurus.config.ts:
 *   clientModules: [colorModeInitPath]
 */
export declare const colorModeInitPath: string;
/**
 * Asset paths for logo and favicon.
 * Copy these to your static folder or reference directly.
 */
export declare const assets: {
    logo: string;
    logoDark: string;
    favicon: string;
};
/**
 * Docusaurus themeConfig fragment.
 * Spread into your themeConfig for consistent styling.
 *
 * Usage:
 *   themeConfig: {
 *     ...brandThemeConfig,
 *     // your overrides
 *   }
 */
export declare const brandThemeConfig: {
    colorMode: {
        defaultMode: "light";
        disableSwitch: boolean;
        respectPrefersColorScheme: boolean;
    };
    navbar: {
        title: string;
    };
};
/**
 * Alias for brandThemeConfig (matches RFC #5 spec)
 */
export declare const themeConfig: {
    colorMode: {
        defaultMode: "light";
        disableSwitch: boolean;
        respectPrefersColorScheme: boolean;
    };
    navbar: {
        title: string;
    };
};
