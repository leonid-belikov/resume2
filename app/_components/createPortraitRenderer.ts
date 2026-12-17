const vertexSource = `#version 300 es
// One triangle that covers the whole canvas.
void main() {
  vec2 corner = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(corner * 2.0 - 1.0, 0.0, 1.0);
}`;

const fragmentHeader = `#version 300 es
precision highp float;

uniform sampler2D u_before;
uniform sampler2D u_now;
uniform float u_progress;
out vec4 color;

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
`;

// In both effects every pixel is read from exactly one of the images, never blended,
// so the transition adds no colours. At progress 0 and 1 the frame equals the image.

// Small blocks switch in a wave from the face outwards.
const blocksSource = `${fragmentHeader}
// 12 x 8 px blocks on the 600 px image, like the glitches around the "now" portrait.
const vec2 GRID = vec2(50.0, 94.0);
const vec2 FACE = vec2(0.5, 0.53);
// The corners of the images are empty, so the wave ends at the shoulders.
const float FACE_TO_EDGE = 0.55;
// Share of the transition that one block takes to shift out and back.
const float BLOCK_TIME = 0.25;
// 0 is a clean wave from the face, 1 is pure noise.
const float RANDOMNESS = 0.4;
const float MAX_SHIFT = 0.12;

void main() {
  ivec2 size = textureSize(u_before, 0);
  vec2 block = floor(gl_FragCoord.xy / vec2(size) * GRID);

  float fromFace = min(length((block + 0.5) / GRID - FACE) / FACE_TO_EDGE, 1.0);
  float start = mix(fromFace, hash(block), RANDOMNESS) * (1.0 - BLOCK_TIME);
  float blockProgress = clamp((u_progress - start) / BLOCK_TIME, 0.0, 1.0);

  // The shift peaks when the block switches images and is 0 at both ends.
  float push = 1.0 - abs(2.0 * blockProgress - 1.0);
  float shift = (hash(block + 17.0) - 0.5) * push * MAX_SHIFT * float(size.x);
  ivec2 pixel = ivec2(gl_FragCoord.xy);
  pixel.x = clamp(pixel.x + int(round(shift)), 0, size.x - 1);

  color = blockProgress < 0.5 ? texelFetch(u_before, pixel, 0) : texelFetch(u_now, pixel, 0);
}`;

// Horizontal strips jerk sideways and flicker between the images, from top to bottom.
const glitchSource = `${fragmentHeader}
// Each row is split into 1 to 4 strips, so their heights differ.
const float ROWS = 24.0;
const float MAX_PARTS = 4.0;
// Share of the transition that one strip takes to settle.
const float STRIP_TIME = 0.35;
// How many times a strip jumps to a new place while it settles.
const float JERKS = 4.0;
// 0 is a clean front from the top, 1 is pure noise.
const float RANDOMNESS = 0.2;
const float MAX_SHIFT = 0.24;

void main() {
  ivec2 size = textureSize(u_before, 0);
  float position = gl_FragCoord.y / float(size.y) * ROWS;
  float row = floor(position);
  float parts = 1.0 + floor(hash(vec2(row, 5.0)) * MAX_PARTS);
  float strip = row + floor(fract(position) * parts) / parts;
  // Whole numbers for every strip: 12 is divisible by any number of parts.
  float seed = round(strip * 12.0);

  float fromTop = 1.0 - strip / ROWS;
  float start = mix(fromTop, hash(vec2(seed, 9.0)), RANDOMNESS) * (1.0 - STRIP_TIME);
  float stripProgress = clamp((u_progress - start) / STRIP_TIME, 0.0, 1.0);
  float jerk = floor(stripProgress * JERKS);

  // The shift is 0 at both ends.
  float push = 1.0 - abs(2.0 * stripProgress - 1.0);
  float shift = (hash(vec2(seed, jerk + 17.0)) - 0.5) * push * MAX_SHIFT * float(size.x);
  ivec2 pixel = ivec2(gl_FragCoord.xy);
  pixel.x = clamp(pixel.x + int(round(shift)), 0, size.x - 1);

  bool switched = hash(vec2(seed, jerk + 31.0)) < stripProgress;
  color = switched ? texelFetch(u_now, pixel, 0) : texelFetch(u_before, pixel, 0);
}`;

const fragmentSources = { blocks: blocksSource, glitch: glitchSource };
const EFFECT: keyof typeof fragmentSources = "glitch";

export type PortraitRenderer = {
  /** Draws one frame: 0 is the `before` image, 1 is `now`. */
  draw: (progress: number) => void;
  dispose: () => void;
};

function createProgram(gl: WebGL2RenderingContext) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertexSource],
    [gl.FRAGMENT_SHADER, fragmentSources[EFFECT]],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) throw new Error("Portrait shader was not created");
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      throw new Error(`Portrait shader: ${gl.getShaderInfoLog(shader)}`);
    }
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(`Portrait program: ${gl.getProgramInfoLog(program)}`);
  }
  return program;
}

function createTexture(gl: WebGL2RenderingContext, unit: number, image: HTMLImageElement) {
  const texture = gl.createTexture();
  gl.activeTexture(gl.TEXTURE0 + unit);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
  return texture;
}

/** Both images must have the same size. Throws when the shaders do not compile. */
export function createPortraitRenderer(
  gl: WebGL2RenderingContext,
  before: HTMLImageElement,
  now: HTMLImageElement,
): PortraitRenderer {
  // The canvas has the size of the image, so the browser scales both the same way.
  gl.canvas.width = before.naturalWidth;
  gl.canvas.height = before.naturalHeight;
  gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);

  const program = createProgram(gl);
  gl.useProgram(program);

  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  const textures = [createTexture(gl, 0, before), createTexture(gl, 1, now)];
  gl.uniform1i(gl.getUniformLocation(program, "u_before"), 0);
  gl.uniform1i(gl.getUniformLocation(program, "u_now"), 1);
  const progressLocation = gl.getUniformLocation(program, "u_progress");

  return {
    draw(progress) {
      gl.uniform1f(progressLocation, progress);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    dispose() {
      textures.forEach((texture) => gl.deleteTexture(texture));
      gl.deleteProgram(program);
    },
  };
}
