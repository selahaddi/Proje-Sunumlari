let supported: boolean | null = null;

export function hasWebGL() {
  if (supported !== null) return supported;
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    supported = Boolean(gl);
  } catch {
    supported = false;
  }
  return supported;
}
