const vertex = `#version 300 es
void main() {
  vec2 corner = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(corner * 2.0 - 1.0, 0.0, 1.0);
}`;

const fragment = `#version 300 es
precision highp float;
uniform sampler2D screenshot;
uniform vec2 viewport;
uniform vec2 slide;
uniform float offset;
uniform float pixelRatio;
out vec4 color;

void main() {
  vec2 halfView = viewport * 0.5;
  vec2 p = vec2(gl_FragCoord.x - halfView.x, halfView.y - gl_FragCoord.y);
  float side = halfView.x - slide.x * 0.5;
  vec2 lens = vec2(sign(p.x) * halfView.x, 0.0);
  vec2 delta = p - lens;
  float radius = max(side, halfView.y * 0.8);
  float strength = 0.24 * exp(-2.2 * dot(delta, delta) / (radius * radius));
  strength *= smoothstep(0.0, 0.66, 1.0 - abs(delta.x) / side);
  p -= delta * strength;

  float x = p.x / halfView.x;
  float depth = (1.06 - sqrt(1.06 * 1.06 - x * x)) / (1.06 - sqrt(1.06 * 1.06 - 1.0));
  float height = slide.y + 0.84 * (viewport.y - slide.y - 4.0) * depth;
  vec2 local = p - vec2(offset * (slide.x + max(12.0 * pixelRatio, slide.x * 0.035)), 0.0);
  vec2 size = vec2(slide.x, height);
  float rounding = clamp(slide.x * 0.02, 8.0 * pixelRatio, 20.0 * pixelRatio);
  vec2 d = abs(local) - size * 0.5 + rounding;
  float edge = length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - rounding;
  vec3 rgb = texture(screenshot, local / size + 0.5).rgb;
  if (edge > 0.5) discard;
  float border = smoothstep(-pixelRatio - 0.5, -pixelRatio + 0.5, edge);
  float alpha = (1.0 - smoothstep(-0.5, 0.5, edge)) * (1.0 - 0.38 * smoothstep(0.0, 1.0, abs(offset)));
  color = vec4(mix(rgb, vec3(0.38), border) * alpha, alpha);
}`;

export function createLens(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl2', { antialias: false, depth: false });
  if (!gl) return null;
  const program = gl.createProgram()!;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error(gl.getProgramInfoLog(program));
    gl.deleteProgram(program);
    return () => canvas.removeAttribute('width');
  }
  gl.useProgram(program);
  const viewport = gl.getUniformLocation(program, 'viewport');
  const slide = gl.getUniformLocation(program, 'slide');
  const pixelRatio = gl.getUniformLocation(program, 'pixelRatio');
  const offset = gl.getUniformLocation(program, 'offset');
  const textures = new Map<HTMLImageElement, { url: string; texture: WebGLTexture }>();
  return (
    images: NodeListOf<HTMLImageElement>,
    position: number,
    width: number,
    height: number,
    ratio: number,
  ) => {
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(viewport, canvas.width, canvas.height);
    gl.uniform2f(slide, width, height);
    gl.uniform1f(pixelRatio, ratio);
    const reach = 0.5 + canvas.width / (2 * width);
    for (let i = Math.ceil(position - reach); i <= position + reach; i++) {
      const img = images[((i % images.length) + images.length) % images.length];
      if (!img.complete || !img.naturalWidth) continue;
      const cached = textures.get(img);
      const texture = cached?.texture ?? gl.createTexture()!;
      gl.bindTexture(gl.TEXTURE_2D, texture);
      if (cached?.url !== img.currentSrc) {
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
        gl.generateMipmap(gl.TEXTURE_2D);
        textures.set(img, { url: img.currentSrc, texture });
      }
      gl.uniform1f(offset, i - position);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
  };
}
