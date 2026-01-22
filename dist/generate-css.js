#!/usr/bin/env bun
"use strict";
/**
 * Generate CSS from brand configuration
 * Run: bun src/generate-css.ts
 */
Object.defineProperty(exports, "__esModule", { value: true });
const fs_1 = require("fs");
const brand_config_1 = require("./brand.config");
const css_generator_1 = require("./css-generator");
const css = (0, css_generator_1.generateBrandCss)(brand_config_1.brand);
const outDir = 'dist/css';
const outPath = `${outDir}/brand.css`;
(0, fs_1.mkdirSync)(outDir, { recursive: true });
(0, fs_1.writeFileSync)(outPath, css);
console.log(`✓ Generated ${outPath}`);
