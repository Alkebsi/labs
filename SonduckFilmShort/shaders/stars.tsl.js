import {
  Fn,
  uv,
  vec2,
  vec4,
  time,
  fwidth,
  smoothstep,
  sin,
  hash,
  instanceIndex,
  uniform,
  color,
} from 'three/tsl';

const starsColor = uniform(color('#1a1a1a'));

export const starsFragmentShader = Fn(() => {
  // My Work
  // const timeOffset = hash(instanceIndex).mul(Math.PI * 100);
  // const speed = float(0.5);
  // const time = timerLocal(speed).add(timeOffset);

  // // Manual rotation
  // const rotationSpeed = float(1.2);
  // const angle = timerLocal(rotationSpeed).add(timeOffset);

  // // Move UV to center
  // const centered = uv().sub(0.5);

  // // Apply 2D rotation
  // const cosA = angle.cos();
  // const sinA = angle.sin();

  // const rotatedX = centered.x.mul(cosA).sub(centered.y.mul(sinA));
  // const rotatedY = centered.x.mul(sinA).add(centered.y.mul(cosA));
  // const rotatedUv = vec2(rotatedX, rotatedY).abs(); // .abs() for symmetry

  // // SHAPE: The "Astroid" Star
  // const starDist = rotatedUv.x.sqrt().add(rotatedUv.y.sqrt());
  // const radius = float(0.7);

  // const signedDistance = starDist.sub(radius);
  // const aaWidth = fwidth(signedDistance);

  // const shapeAlpha = smoothstep(aaWidth.negate(), aaWidth, signedDistance)
  //   .negate()
  //   .add(1.0);

  // // ANIMATE: Pop, Linger, Hide
  // const rawSine = sin(time).mul(0.5).add(0.5);
  // const pop = rawSine.pow(5.0);
  // const blink = smoothstep(0.6, 1, pop);

  // return vec4(starColor, shapeAlpha.mul(blink));

  // AI Cleaned Version
  const timeOffset = hash(instanceIndex).mul(Math.PI * 100);
  const angle = time.mul(1.2).add(timeOffset);
  const centered = uv().sub(0.5);
  const rotatedUv = vec2(
    centered.x.mul(angle.cos()).sub(centered.y.mul(angle.sin())),
    centered.x.mul(angle.sin()).add(centered.y.mul(angle.cos()))
  ).abs();

  const starDist = rotatedUv.x.sqrt().add(rotatedUv.y.sqrt());
  const shapeAlpha = smoothstep(
    fwidth(starDist).negate(),
    fwidth(starDist),
    starDist.sub(0.7)
  )
    .negate()
    .add(1.0);
  const blink = smoothstep(
    0.6,
    1,
    sin(time.mul(0.5).add(timeOffset)).mul(0.5).add(0.5).pow(5.0)
  );

  return vec4(starsColor, shapeAlpha.mul(blink));
})();
