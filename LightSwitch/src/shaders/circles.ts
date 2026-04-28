import {
  Fn,
  texture as tslTexture,
  uv,
  vec3,
  vec4,
  uniformTexture,
} from 'three/tsl';
import { Texture } from 'three/webgpu';
import { stateUniform } from './text';

export const circlesTexture = uniformTexture(new Texture());

export const circlesFragment = Fn(() => {
  const tex = tslTexture(circlesTexture, uv());

  const col = tex.rgb.pow(vec3(1.4)).mul(stateUniform.oneMinus().mul(0.5).add(1))
  const alpha = tex.r.smoothstep(0.2, 0.5);

  return vec4(col, alpha);
})();
