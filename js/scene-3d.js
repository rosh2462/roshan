// Every 3D chapter shares a single, lazy-loaded copy of Three.js.
export { startLab } from './lab/lab.js';
export { startPortrait } from './face/renderer.js';
export { loadPortraitAsset, portraitPresentation } from './face/asset.js';

export { sampleTextTargets } from './face/text.js';
export { startBMWBridge } from './bmw/renderer.js';
export { startNow } from './now/now.js';
export { startWear } from './bmw/wear.js';
export { startOpening } from './opening/opening.js';
