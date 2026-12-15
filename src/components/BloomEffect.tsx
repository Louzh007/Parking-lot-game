import {
  Bloom,
  EffectComposer,
  ToneMapping,
  Vignette,
  wrapEffect,
} from "@react-three/postprocessing";
import { BlendFunction, BloomEffect as PostprocessingBloom } from "postprocessing";

class ParkingBloomEffect extends PostprocessingBloom {
  constructor(options: ConstructorParameters<typeof PostprocessingBloom>[0]) {
    super(options);
    // 在亮部提取时滤掉无效像素，避免模糊把它扩散成方块。
    this.luminanceMaterial.fragmentShader = this.luminanceMaterial.fragmentShader.replace(
      "float l=luminance(texel.rgb);",
      `if (any(isnan(texel)) || any(isinf(texel))) {
        gl_FragColor = vec4(0.0);
        return;
      }
      float l=luminance(texel.rgb);`,
    );
  }
}

const ParkingBloom = wrapEffect(ParkingBloomEffect, { blendFunction: BlendFunction.ADD });

export function BloomEffect({ isGameMode }: { isGameMode: boolean }) {
  const SceneBloom = isGameMode ? ParkingBloom : Bloom;
  return (
    <EffectComposer multisampling={4}>
      <SceneBloom intensity={0.75} mipmapBlur luminanceThreshold={7} />
      <ToneMapping />
      <Vignette offset={.32} darkness={isGameMode ? .41 : 0} />
    </EffectComposer>
  );
}
