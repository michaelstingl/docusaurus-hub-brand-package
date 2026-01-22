"use strict";
/**
 * Brand Package Exports
 *
 * Usage:
 *   import { brand, themeConfig, cssPath } from '@scope/docusaurus-brand';
 */
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.themeConfig = exports.brandThemeConfig = exports.assets = exports.colorModeInitPath = exports.cssPath = exports.hslToHex = exports.hexToHsl = exports.generateGoogleFontsUrl = exports.generateColorVariants = exports.generateBrandCss = exports.brand = void 0;
const path = __importStar(require("path"));
// Re-export brand configuration
var brand_config_1 = require("./brand.config");
Object.defineProperty(exports, "brand", { enumerable: true, get: function () { return brand_config_1.brand; } });
// Re-export CSS generation utilities
var css_generator_1 = require("./css-generator");
Object.defineProperty(exports, "generateBrandCss", { enumerable: true, get: function () { return css_generator_1.generateBrandCss; } });
Object.defineProperty(exports, "generateColorVariants", { enumerable: true, get: function () { return css_generator_1.generateColorVariants; } });
Object.defineProperty(exports, "generateGoogleFontsUrl", { enumerable: true, get: function () { return css_generator_1.generateGoogleFontsUrl; } });
Object.defineProperty(exports, "hexToHsl", { enumerable: true, get: function () { return css_generator_1.hexToHsl; } });
Object.defineProperty(exports, "hslToHex", { enumerable: true, get: function () { return css_generator_1.hslToHex; } });
// __dirname in compiled output is dist/, so css is at dist/css/
// and theme is at dist/theme/
/**
 * Path to the generated brand CSS file.
 * Use in docusaurus.config.ts:
 *   theme: { customCss: [cssPath, './src/css/custom.css'] }
 */
exports.cssPath = path.join(__dirname, 'css', 'brand.css');
/**
 * Path to the ColorModeInit client module.
 * Use in docusaurus.config.ts:
 *   clientModules: [colorModeInitPath]
 */
exports.colorModeInitPath = path.join(__dirname, 'theme', 'ColorModeInit.js');
/**
 * Asset paths for logo and favicon.
 * Copy these to your static folder or reference directly.
 */
exports.assets = {
    logo: path.join(__dirname, 'assets', 'logo.svg'),
    logoDark: path.join(__dirname, 'assets', 'logo-dark.svg'),
    favicon: path.join(__dirname, 'assets', 'favicon.ico'),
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
exports.brandThemeConfig = {
    colorMode: {
        defaultMode: 'light',
        disableSwitch: false,
        respectPrefersColorScheme: false, // Use ColorModeInit instead for 2-way toggle
    },
    navbar: {
        title: '', // Empty: logo is shown, first nav item indicates context
    },
};
/**
 * Alias for brandThemeConfig (matches RFC #5 spec)
 */
exports.themeConfig = exports.brandThemeConfig;
