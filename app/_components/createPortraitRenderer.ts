const vertexSource = `#version 300 es
// One triangle that covers the whole canvas.
void main() {
  vec2 corner = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(corner * 2.0 - 1.0, 0.0, 1.0);
}`;

// Horizontal strips jerk sideways and flicker between the images, from top to bottom,
// with specks of noise around the front. Every pixel, noise included, is read from
// exactly one of the images and never blended, so the transition adds no colours.
// At progress 0 and 1 the frame equals the image.
const fragmentSource = `#version 300 es
precision highp float;

uniform sampler2D u_before;
uniform sampler2D u_now;
uniform float u_progress;
out vec4 color;

// Each row is split into 1 to 4 strips, so their heights differ.
const float ROWS = 100.0;
const float MAX_PARTS = 4.0;
// Share of the transition that one strip takes to settle.
const float STRIP_TIME = 0.35;
// How many times a strip jumps to a new place while it settles.
const float JERKS = 4.0;
// 0 is a clean front from the top, 1 is pure noise.
const float RANDOMNESS = 0.2;
const float MAX_SHIFT = 0.24;

// Specks across the image width: 4 px each on the 600 px image.
const float SPECKS = 150.0;
// Share of the pixels that are noise at the front.
const float NOISE = 0.18;
// How far a speck can be from the place its colour comes from.
const float NOISE_SPREAD = 0.3;
// How many times the noise changes during the transition.
const float NOISE_FRAMES = 24.0;

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

// Progress of a part of the image that starts to change at \`start\` (0 to 1).
float partProgress(float start) {
  return clamp((u_progress - start * (1.0 - STRIP_TIME)) / STRIP_TIME, 0.0, 1.0);
}

// 0 at both ends, 1 halfway.
float peak(float progress) {
  return 1.0 - abs(2.0 * progress - 1.0);
}

void main() {
  ivec2 size = textureSize(u_before, 0);
  ivec2 pixel = ivec2(gl_FragCoord.xy);

  float position = gl_FragCoord.y / float(size.y) * ROWS;
  float row = floor(position);
  float parts = 1.0 + floor(hash(vec2(row, 5.0)) * MAX_PARTS);
  float strip = row + floor(fract(position) * parts) / parts;
  // Whole numbers for every strip: 12 is divisible by any number of parts.
  float seed = round(strip * 12.0);

  float progress = partProgress(mix(1.0 - strip / ROWS, hash(vec2(seed, 9.0)), RANDOMNESS));
  float jerk = floor(progress * JERKS);
  float shift = (hash(vec2(seed, jerk + 17.0)) - 0.5) * peak(progress) * MAX_SHIFT;
  bool switched = hash(vec2(seed, jerk + 31.0)) < progress;

  int speckSize = max(size.x / int(SPECKS), 1);
  ivec2 speck = pixel / speckSize;
  vec2 speckSeed = vec2(speck) + vec2(floor(u_progress * NOISE_FRAMES) * 37.0, 0.0);
  float speckProgress = partProgress(1.0 - float(speck.y * speckSize) / float(size.y));
  if (hash(speckSeed) < NOISE * peak(speckProgress)) {
    // The whole speck takes the colour of one pixel.
    pixel = speck * speckSize;
    shift = (hash(speckSeed + vec2(0.0, 211.0)) - 0.5) * NOISE_SPREAD;
    switched = hash(speckSeed + vec2(0.0, 431.0)) < 0.5;
  }

  pixel.x = clamp(pixel.x + int(round(shift * float(size.x))), 0, size.x - 1);
  color = switched ? texelFetch(u_now, pixel, 0) : texelFetch(u_before, pixel, 0);
}`;

export type PortraitRenderer = {
  /** Draws one frame: 0 is the `before` image, 1 is `now`. */
  draw: (progress: number) => void;
  dispose: () => void;
};

function createProgram(gl: WebGL2RenderingContext) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertexSource],
    [gl.FRAGMENT_SHADER, fragmentSource],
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
