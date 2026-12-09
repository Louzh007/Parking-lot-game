import * as THREE from "three";
import CSM from "three-custom-shader-material/vanilla";
import { animate } from "motion";
import type { AnimationPlaybackControlsWithThen } from "motion";
import PSRD from "./PSRD";
import Voronoi from "./Voronoi";

const prevColor = new THREE.Color("red");
const prevColorPerl = new THREE.Color("red");
const prevColorFlakes = new THREE.Color("silver");

export interface CarPaintMaterialOptions {
  /** 是否启用近景程序化金属颗粒与橘皮纹细节（展厅 true / 游戏 false） */
  enableMicroDetail?: boolean;
}

function buildFragmentShader(enableMicroDetail: boolean) {
  const noiseHelpers = enableMicroDetail ? `${Voronoi}\n${PSRD}` : "";
  const microDetailBlock = enableMicroDetail
    ? /* glsl */ `
          // Flakes：超过 3m 远景时 farFade 为 0，直接跳过 27 次 3D Voronoi 循环
          float farFade = 1.0 - clamp(mapLinear(dist, 0.0, 3.0, 0.0, 1.0), 0.0, 1.0);
          float noise = 0.0;
          if (farFade > 0.001 && f > 0.001) {
            float nearFade = mix(0.12, 1.0, smoothstep(0.28, 1.15, dist));
            noise = voronoi3DGrayscale(samplePosition * 1000.0);
            noise = smoothstep(0.2, 1.0, noise) * f * farFade * nearFade;
          }

          csm_Roughness = mapLinear(noise, 0.0, 1.0, 0.3, 0.2);
          csm_Metalness = mapLinear(noise, 0.0, 1.0, 1.0, 0.0);

          // Orange peel：仅在近距离 4.5m 内计算橘皮微法线，并传 alpha=0 走快路径
          if (dist < 4.5) {
            vec3 gradient;
            psrdnoise(samplePosition * 100.0, vec3(0.0), 0.0, gradient);
            csm_ClearcoatNormal = normalize(gradient) * 0.005;
          }
      `
    : /* glsl */ `
          float noise = 0.0;
          csm_Roughness = 0.3;
          csm_Metalness = 1.0;
      `;

  const flakeColorBlock = enableMicroDetail
    ? /* glsl */ `
          if (noise > 0.001) {
            vec3 flakeColor = overlayBlend(mix(uColorFlakesPrev, uColorFlakes, uColorTransitionProgress), csm_DiffuseColor.rgb, 0.5);
            csm_DiffuseColor.rgb = mix(csm_DiffuseColor.rgb, flakeColor, smoothstep(0.0, 0.3, noise));
          }
      `
    : "";

  return /* glsl */ `
        varying vec3 v_WorldPosition;
        varying vec3 v_Normal;
        varying vec3 v_ViewDir;

        uniform vec3 uColorPerl;
        uniform vec3 uColorPerlPrev;
        uniform vec3 uColorFlakes;
        uniform vec3 uColorFlakesPrev;
        uniform vec3 uColor;
        uniform vec3 uColorPrevious;
        uniform float uColorTransitionProgress;

        float fresnel(vec3 viewDir, vec3 normal, float power) {
          float dotNV = dot(viewDir, normal);
          return clamp(pow(1.0 - dotNV, power), 0.0, 1.0);
        }

        ${noiseHelpers}

        float mapLinear(float value, float min1, float max1, float min2, float max2) {
          return min2 + (max2 - min2) * (value - min1) / (max1 - min1);
        }

        vec3 overlayBlend(vec3 base, vec3 blend, float factor) {
          vec3 result = mix(base, blend, factor);
          result = mix(result, 2.0 * base * blend, factor);
          return result;
        }

        void main() {
          vec3 samplePosition = v_WorldPosition;
          float dist = length(samplePosition - cameraPosition);

          // Fresnel
          float f = fresnel(v_ViewDir, v_Normal, 2.0);
          f = smoothstep(-0.2, 0.7, f);

          ${microDetailBlock}

          // Color
          vec3 transitionColor = mix(uColorPrevious, uColor, uColorTransitionProgress);
          csm_DiffuseColor.rgb = transitionColor;

          // Color flakes
          ${flakeColorBlock}

          // Color Perl
          float perlFresnel = fresnel(v_ViewDir, v_Normal, 2.0);
          perlFresnel = smoothstep(0.1, 0.4, perlFresnel);

          vec3 perlColor = overlayBlend(mix(uColorPerlPrev, uColorPerl, uColorTransitionProgress), csm_DiffuseColor.rgb, 0.2);
          csm_DiffuseColor.rgb = mix(csm_DiffuseColor.rgb, perlColor, perlFresnel);
        }
      `;
}

export class CarPaintMaterial extends CSM<typeof THREE.MeshPhysicalMaterial> {
  constructor(
    baseMaterial?: THREE.Material,
    options: CarPaintMaterialOptions = {},
  ) {
    const enableMicroDetail = options.enableMicroDetail ?? true;
    const physicalBase = baseMaterial as
      | Partial<THREE.MeshPhysicalMaterial>
      | undefined;

    super({
      baseMaterial: THREE.MeshPhysicalMaterial,
      vertexShader: /* glsl */ `
        varying vec3 v_WorldPosition;
        varying vec3 v_Normal;
        varying vec3 v_ViewDir;

        void main() {
          v_Normal = (modelMatrix * vec4(normal, 0.0)).xyz;
          v_WorldPosition = (modelMatrix * vec4(position, 1.0)).xyz;
          v_ViewDir = normalize(cameraPosition - v_WorldPosition);
        }
      `,
      fragmentShader: buildFragmentShader(enableMicroDetail),
      uniforms: {
        uColor: { value: prevColor.clone() },
        uColorPrevious: { value: prevColor.clone() },
        uColorPerl: { value: prevColorPerl.clone() },
        uColorPerlPrev: { value: prevColorPerl.clone() },
        uColorFlakes: { value: prevColorFlakes.clone() },
        uColorFlakesPrev: { value: prevColorFlakes.clone() },
        uColorTransitionProgress: { value: 0.0 },
      },
      roughness: 0.2,
      metalness: 1,
      clearcoat: 1,
      clearcoatRoughness: 0,
      toneMapped: true,
      aoMap: physicalBase?.aoMap ?? null,
      aoMapIntensity: 2,
      normalMap: physicalBase?.normalMap ?? null,
    });
  }

  _animation: AnimationPlaybackControlsWithThen | null = null;

  setColors(
    color: THREE.ColorRepresentation,
    colorPerl: THREE.ColorRepresentation = "red",
    colorFlakes: THREE.ColorRepresentation = "silver",
  ) {
    this.uniforms.uColorPrevious.value.copy(this.uniforms.uColor.value);
    this.uniforms.uColorPerlPrev.value.copy(this.uniforms.uColorPerl.value);
    this.uniforms.uColorFlakesPrev.value.copy(
      this.uniforms.uColorFlakes.value,
    );
    prevColor.copy(this.uniforms.uColor.value);
    prevColorPerl.copy(this.uniforms.uColorPerl.value);
    prevColorFlakes.copy(this.uniforms.uColorFlakes.value);
    this.uniforms.uColor.value.set(color);
    this.uniforms.uColorPerl.value.set(colorPerl);
    this.uniforms.uColorFlakes.value.set(colorFlakes);
    this.uniforms.uColorTransitionProgress.value = 0.0; // Reset transition progress

    if (this._animation) {
      this._animation.complete();
    }
    this._animation = animate(0, 1, {
      onUpdate: (v) => {
        this.uniforms.uColorTransitionProgress.value = v;
      },
      duration: 1,
    });
  }

  override dispose() {
    this._animation?.stop();
    this._animation = null;
    super.dispose();
  }
}
