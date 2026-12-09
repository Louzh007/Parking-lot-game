import {
  Bloom,
  EffectComposer,
  ToneMapping,
} from "@react-three/postprocessing";

export function BloomEffect() {
  return (
    <EffectComposer multisampling={4}>
      <Bloom intensity={0.75} mipmapBlur luminanceThreshold={7} />
      <ToneMapping />
    </EffectComposer>
  );
}
