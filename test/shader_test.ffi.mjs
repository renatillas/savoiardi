/** What Three.js does before it compiles a material. */
export function compile(material, vertexShader, fragmentShader) {
  const shader = { vertexShader, fragmentShader };
  material.onBeforeCompile(shader);
  return [material.customProgramCacheKey(), shader.vertexShader, shader.fragmentShader];
}
