// Custom GLSL shaders for Duibits' persistent 3D WebGL scene.
// Restrained monochrome silver + single electric cyan (#38BDF8) accent.

export const PARTICLE_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uMorphRings;
  uniform float uMorphWave;
  uniform float uMorphGrid;
  uniform float uScrollVelocity;
  uniform vec2 uPointer;

  attribute vec3 aRingPos;
  attribute vec3 aWavePos;
  attribute vec3 aGridPos;
  attribute float aScale;
  attribute float aSeed;
  attribute float aAccent;

  varying float vAccent;
  varying float vDepth;
  varying float vAlpha;

  void main() {
    // Base position: sculptural double-helix torus core
    vec3 corePos = position;

    // Fluid vertex wave displacement along core
    float waveA = sin(uTime * 0.55 + aSeed * 12.566 + corePos.x * 0.85) * 0.16;
    float waveB = cos(uTime * 0.45 + aSeed * 8.12 + corePos.z * 0.85) * 0.14;
    corePos += normalize(corePos + vec3(0.0001)) * (waveA * 0.55 + waveB * 0.45);

    // Orbital ring formation with gentle axial oscillation
    vec3 ringPos = aRingPos;
    float ringAngle = uTime * (0.18 + aSeed * 0.14);
    float cs = cos(ringAngle);
    float sn = sin(ringAngle);
    ringPos.xz = mat2(cs, -sn, sn, cs) * ringPos.xz;
    ringPos.y += sin(uTime * 0.7 + aSeed * 6.283) * 0.12;

    // Floating wave matrix formation (Process / Pricing / Contact calm)
    vec3 wavePos = aWavePos;
    wavePos.y += sin(wavePos.x * 0.65 + uTime * 0.75) * 0.48
               + cos(wavePos.z * 0.55 + uTime * 0.58) * 0.36;

    // Elevated calm parallax grid for /projects route
    vec3 gridPos = aGridPos;
    gridPos.y += sin(gridPos.x * 0.45 + gridPos.z * 0.35 + uTime * 0.4) * 0.18;

    // Smooth morph blending driven by scroll choreography & route state
    vec3 pos = mix(corePos, ringPos, clamp(uMorphRings, 0.0, 1.0));
    pos = mix(pos, wavePos, clamp(uMorphWave, 0.0, 1.0));
    pos = mix(pos, gridPos, clamp(uMorphGrid, 0.0, 1.0));

    // Subtle scroll-velocity Z stretch for kinetic inertia
    float velStretch = clamp(abs(uScrollVelocity) * 0.035, 0.0, 1.15);
    pos.z += sign(pos.z + 0.001) * velStretch * (0.2 + aSeed * 0.35);

    // Subtle pointer field ripple
    pos.x += uPointer.x * (0.12 + aSeed * 0.15) * (1.0 - uMorphGrid * 0.5);
    pos.y += uPointer.y * (0.12 + aSeed * 0.15) * (1.0 - uMorphGrid * 0.5);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float dist = max(-mvPosition.z, 0.8);
    float size = aScale * uPixelRatio * (46.0 / dist);
    gl_PointSize = clamp(size * (1.0 + velStretch * 0.25), 1.0, 18.0);

    vAccent = aAccent;
    vDepth = smoothstep(26.0, 2.5, dist);
    vAlpha = mix(0.28, 0.92, vDepth) * (0.68 + 0.32 * sin(uTime * 1.1 + aSeed * 18.0));
    // Softly calm brightness on /projects route so cards remain maximally readable
    vAlpha *= mix(1.0, 0.58, clamp(uMorphGrid, 0.0, 1.0));
  }
`;

export const PARTICLE_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColorBase;
  uniform vec3 uColorAccent;

  varying float vAccent;
  varying float vDepth;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float r = length(uv);
    if (r > 0.5) discard;

    // Soft glowing radial falloff with crisp center core
    float core = smoothstep(0.5, 0.06, r);
    float halo = pow(core, 2.2);
    vec3 color = mix(uColorBase, uColorAccent, vAccent * (0.65 + 0.35 * vDepth));

    // Slightly brighter center specular
    color += vec3(0.22, 0.32, 0.42) * smoothstep(0.22, 0.0, r) * vAccent;

    gl_FragColor = vec4(color, halo * vAlpha);
  }
`;

export const CORE_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying float vNoise;

  void main() {
    float disp = sin(position.x * 2.8 + uTime * 0.7)
               * cos(position.y * 2.5 - uTime * 0.55)
               * sin(position.z * 2.6 + uTime * 0.45);
    vec3 displaced = position + normal * disp * 0.085;

    vec4 mvPos = modelViewMatrix * vec4(displaced, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    vNoise = disp * 0.5 + 0.5;

    gl_Position = projectionMatrix * mvPos;
  }
`;

export const CORE_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uAccent;
  uniform float uOpacity;
  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying float vNoise;

  void main() {
    float fresnel = pow(1.0 - max(dot(normalize(vNormal), normalize(vViewDir)), 0.0), 3.0);
    vec3 silver = vec3(0.72, 0.77, 0.84);
    vec3 col = mix(silver * 0.09, uAccent, fresnel * 0.82 + vNoise * 0.14);
    float alpha = (fresnel * 0.52 + 0.04) * uOpacity;
    gl_FragColor = vec4(col, alpha);
  }
`;
