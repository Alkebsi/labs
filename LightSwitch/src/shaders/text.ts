import {
  Fn,
  texture as tslTexture,
  uv,
  vec3,
  vec4,
  uniformTexture,
  vec2,
  uniform,
} from 'three/tsl';
import { Texture } from 'three/webgpu';

export const textsTexture = uniformTexture(new Texture());
export const stateUniform = uniform(1);

const textSize = 0.72;
const col = vec3(stateUniform.mix(0.15, 1));
const dark = vec3(stateUniform.mix(1, 0.15));

const borderThickness = 0.25;
const bottomBorder = uv().y.step(borderThickness);
const topBorder = uv().oneMinus().y.step(borderThickness);

export const onFragment = Fn(() => {
  const tex = tslTexture(
    textsTexture,
    uv().mul(textSize).add(vec2(-0.086, 0.145))
  );

  const alpha = tex.r.oneMinus().smoothstep(0, 1);

  const leftBorder = uv().x.step(0.12);
  alpha.mulAssign(bottomBorder.mul(topBorder).mul(leftBorder));

  return vec4(dark, alpha);
})();

export const offFragment = Fn(() => {
  const tex = tslTexture(textsTexture, uv().mul(textSize).add(vec2(0, -0.19)));

  const alpha = tex.r.oneMinus().smoothstep(0, 1);

  alpha.mulAssign(bottomBorder.mul(topBorder));

  return vec4(col.mul(0.85), alpha);
})();

export const suFragment = Fn(() => {
  const tex = tslTexture(
    textsTexture,
    uv().mul(textSize).add(vec2(0.383, 0.476))
  );

  const alpha = tex.r.oneMinus().smoothstep(0.2, 1);

  const leftBorder = uv().x.step(0.1);
  alpha.mulAssign(bottomBorder.mul(topBorder).mul(leftBorder));

  return vec4(dark.mul(1.5), alpha);
})();

export const erFragment = Fn(() => {
  const tex = tslTexture(
    textsTexture,
    uv().mul(textSize).add(vec2(-0.13, 0.476))
  );

  const alpha = tex.r.oneMinus().smoothstep(0.2, 1);

  const leftBorder = uv().x.step(0.2);
  const rightBorder = uv().oneMinus().x.step(0.12);
  alpha.mulAssign(bottomBorder.mul(topBorder).mul(rightBorder).mul(leftBorder));

  return vec4(dark.mul(1.5), alpha);
})();
