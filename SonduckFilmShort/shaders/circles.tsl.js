// Shaders.js
import * as THREE from 'three';
import {
  Fn,
  uv,
  vec2,
  distance,
  vec4,
  fwidth,
  smoothstep,
  mix,
  frontFacing,
  uniform,
  color,
} from 'three/tsl';
import App from '../index.js';

// Uniforms
const mainCircleColor = uniform(color('#1a1a1a'));
const floatingCirFillColor = uniform(color('#e6e6e6'));
const floatingCirStrokeColor = uniform(color('#1a1a1a'));

// Main Circle Fragment Shader
export const mainCirFragmentShader = Fn(() => {
  // My work
  // const center = vec2(float(0.5), float(0.5));
  // const radius = float(0.5);

  // const dist = distance(uv(), center);
  // const signedDistance = dist.sub(radius);
  // const aaWidth = fwidth(signedDistance);

  // const alpha = smoothstep(aaWidth.negate(), aaWidth, signedDistance)
  //   .negate()
  //   .add(float(1.0));

  // const solidColor = mainCircleColor;
  // return vec4(solidColor, alpha);

  // AI Cleaned Version
  const dist = distance(uv(), vec2(0.5));
  const alpha = smoothstep(fwidth(dist).negate(), fwidth(dist), dist.sub(0.5))
    .negate()
    .add(1.0);
  return vec4(mainCircleColor, alpha);
})();

// Floating Circles Fragment Shader
export const floatingCirFragmentShader = Fn(() => {
  // My Work
  // const correctedUV = frontFacing ? uv() : vec2(0);

  // const center = vec2(float(0.5), float(0.5));
  // const dist = distance(correctedUV, center);

  // // Stroke thickness configuration
  // const innerRadius = float(0.488); // Inner edge of the stroke
  // const outerRadius = float(0.5); // Outer edge of the stroke

  // // Calculate Outer Alpha
  // const outerSignedDistance = dist.sub(outerRadius);
  // const outerAAWidth = fwidth(outerSignedDistance);
  // const outerShapeAlpha = smoothstep(
  //   outerAAWidth.negate(),
  //   outerAAWidth,
  //   outerSignedDistance
  // )
  //   .negate()
  //   .add(float(1.0));

  // // Calculate Inner Alpha
  // const innerSignedDistance = dist.sub(innerRadius);
  // const innerAAWidth = fwidth(innerSignedDistance);
  // const innerFillAlpha = smoothstep(
  //   innerAAWidth.negate(),
  //   innerAAWidth,
  //   innerSignedDistance
  // )
  //   .negate()
  //   .add(float(1.0));

  // // Mix Colors

  // const mixedRgbColor = mix(
  //   floatingCirStrokeColor,
  //   floatingCirFillColor,
  //   innerFillAlpha
  // );

  // // Final color
  // return vec4(mixedRgbColor, outerShapeAlpha);

  // AI Cleaned Version
  const correctedUV = frontFacing ? uv() : vec2(0.5);
  const dist = distance(correctedUV, vec2(0.5));
  const outerAlpha = smoothstep(
    fwidth(dist).negate(),
    fwidth(dist),
    dist.sub(0.5)
  )
    .negate()
    .add(1.0);
  const innerFill = smoothstep(
    fwidth(dist).negate(),
    fwidth(dist),
    dist.sub(0.488)
  )
    .negate()
    .add(1.0);
  return vec4(
    mix(floatingCirStrokeColor, floatingCirFillColor, innerFill),
    outerAlpha
  );
})();

requestAnimationFrame(() => {
  const app = new App();
  setTests(app.tests.gui);
});

const setTests = (gui) => {
  const folder = gui?.addFolder('Subject');
  folder?.addColor(mainCircleColor, 'value').name('Main Color');
  folder?.addColor(floatingCirFillColor, 'value').name('Fill Color');
  folder?.addColor(floatingCirStrokeColor, 'value').name('Stroke Color');
};
