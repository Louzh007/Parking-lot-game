import * as THREE from "three";

export class CloudMaterial extends THREE.ShaderMaterial {
  constructor() {
    super({
      transparent: true,
      depthWrite: false,

      vertexShader: /* glsl */ `
        varying vec2 vUv;
        varying float vWorldY;
        varying float vCameraFacing;

        void main() {
          vUv = uv;
          vec4 worldPos = modelMatrix * instanceMatrix * vec4(position, 1.0);
          vWorldY = worldPos.y;
          gl_Position = projectionMatrix * viewMatrix * worldPos;

          // 基于车身当前的局部 +Z 朝向与相对相机方向判断可见性，
          // 即使车辆移动或掉头，烟雾也始终只在正侧面背后出现，绝不挡在镜头前
          vec3 carWorldPos = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
          vec3 carSideNormal = normalize((modelMatrix * vec4(0.0, 0.0, 1.0, 0.0)).xyz);
          vec3 toCamera = normalize(cameraPosition - carWorldPos);
          vCameraFacing = smoothstep(0.12, 0.55, dot(toCamera, carSideNormal));
        }
      `,
      fragmentShader: /* glsl */ `
        varying vec2 vUv;
        varying float vWorldY;
        varying float vCameraFacing;

        uniform sampler2D uMap;
        uniform float uOpacity;

        void main() {
          vec4 mapColor = texture2D(uMap, vUv);
          float heightMask = smoothstep(0.1, 1.0, clamp(vWorldY / 3.0, 0.0, 1.0));
          gl_FragColor = vec4(
            mapColor.rgb,
            mapColor.a * heightMask * uOpacity * vCameraFacing
          );
        }
      `,
      uniforms: {
        uMap: { value: null },
        uOpacity: { value: 0.0 },
      },
    });
  }

  set map(texture: THREE.Texture) {
    this.uniforms.uMap.value = texture;
  }

  set cloudOpacity(value: number) {
    if (this.uniforms?.uOpacity) {
      this.uniforms.uOpacity.value = value;
    }
  }
}
