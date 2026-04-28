import {
  Fn,
  texture as tslTexture,
  uv,
  vec3,
  vec4,
  uniformTexture,
} from 'three/tsl';
import { Texture } from 'three/webgpu';

export const shadowsTexture = uniformTexture(new Texture());
const tex = tslTexture(shadowsTexture, uv());

export const shadowsFragment = Fn(() => {
  const col = vec3(0.02);
  const alpha = tex.r.smoothstep(0, 0.5).oneMinus().mul(0.8);

  return vec4(col, alpha);
})();
