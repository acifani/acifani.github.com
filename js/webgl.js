// Small helpers around WebGL 2, shared by the two paintings.

// Every painting is drawn on one large triangle. `uv` runs from the top left
// of the visible part of the painting (0, 0) to its bottom right (1, 1).
const FULL_SCREEN = `#version 300 es
out vec2 uv;
void main() {
  vec2 corner = vec2(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1.);
  uv = vec2(corner.x * .5 + .5, .5 - corner.y * .5);
  gl_Position = vec4(corner, 0., 1.);
}`;

// Starts compiling. Call `ready` before the first use, so the page doesn't have to wait for it.
export function createProgram(gl, vertex, fragment) {
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex ?? FULL_SCREEN], [gl.FRAGMENT_SHADER, fragment]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source.trim());
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  const uniforms = {};

  return {
    async ready() {
      const parallel = gl.getExtension('KHR_parallel_shader_compile');
      while (parallel && !gl.isContextLost() && !gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR)) {
        await new Promise((resolve) => setTimeout(resolve, 10));
      }
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        const logs = (gl.getAttachedShaders(program) ?? []).map((shader) => gl.getShaderInfoLog(shader));
        throw new Error([gl.getProgramInfoLog(program), ...logs].join('\n'));
      }
      for (let i = 0; i < gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS); i++) {
        const { name, type } = gl.getActiveUniform(program, i);
        uniforms[name.replace('[0]', '')] = { type, location: gl.getUniformLocation(program, name) };
      }
    },
    // Textures are passed as uniforms too, and get their unit here.
    use(values) {
      gl.useProgram(program);
      let unit = 0;
      for (const [name, value] of Object.entries(values)) {
        if (!uniforms[name]) continue;
        const { location, type } = uniforms[name];
        if (type === gl.SAMPLER_2D) {
          gl.activeTexture(gl.TEXTURE0 + unit);
          gl.bindTexture(gl.TEXTURE_2D, value);
          gl.uniform1i(location, unit++);
        } else if (type === gl.FLOAT) value.length ? gl.uniform1fv(location, value) : gl.uniform1f(location, value);
        else if (type === gl.FLOAT_VEC2) gl.uniform2fv(location, value);
        else if (type === gl.FLOAT_VEC4) gl.uniform4fv(location, value);
      }
    },
  };
}

function setSampling(gl, { minify, magnify = gl.LINEAR, wrap }) {
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, minify);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, magnify);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap);
}

// Decodes off the main thread, so the page keeps scrolling meanwhile.
export async function loadImage(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url}: ${response.status}`);
  return createImageBitmap(await response.blob(), { premultiplyAlpha: 'none', colorSpaceConversion: 'none' });
}

export function createTexture(gl, image) {
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
  gl.generateMipmap(gl.TEXTURE_2D);
  setSampling(gl, { minify: gl.LINEAR_MIPMAP_LINEAR, wrap: gl.MIRRORED_REPEAT });
  return texture;
}

// Something to draw on that is not the screen. With `blurs`, smaller and smaller
// versions of the result are kept too, for a cheap way to read it out of focus.
export function createLayer(gl, { blurs = false } = {}) {
  const texture = gl.createTexture();
  const target = gl.createFramebuffer();
  let width = 0;
  let height = 0;

  return {
    texture,
    resize(newWidth, newHeight) {
      width = Math.max(1, Math.round(newWidth));
      height = Math.max(1, Math.round(newHeight));
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      setSampling(gl, { minify: blurs ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR, wrap: gl.CLAMP_TO_EDGE });
      gl.bindFramebuffer(gl.FRAMEBUFFER, target);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    },
    draw(paint) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, target);
      gl.viewport(0, 0, width, height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      paint();
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      if (!blurs) return;
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.generateMipmap(gl.TEXTURE_2D);
    },
  };
}

// `attributes` lists the size of each vertex attribute, in order, starting at `location`.
export function describeBuffer(gl, buffer, location, attributes, perInstance = false) {
  const stride = attributes.reduce((sum, size) => sum + size, 0) * 4;
  let offset = 0;
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  for (const size of attributes) {
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, size, gl.FLOAT, false, stride, offset);
    gl.vertexAttribDivisor(location, perInstance ? 1 : 0);
    offset += size * 4;
    location++;
  }
}

// Two tiles that repeat without a seam:
// `clouds` has four different soft noises, one per channel.
// `paper` has the grain of watercolor paper: broad bumps in red, fine ones in green.
export async function createNoise(gl) {
  const source = `#version 300 es
precision highp float;
precision highp int;
in vec2 uv;
out vec4 color;
uniform float isPaper;

float hash(ivec2 p, int seed) {
  uint h = uint(p.x) * 374761393u + uint(p.y) * 668265263u + uint(seed) * 1440662683u;
  h = (h ^ (h >> 13)) * 1274126177u;
  return float((h ^ (h >> 16)) & 0xffffffu) / 16777215.;
}

float bumps(vec2 position, int period, int seed) {
  vec2 p = position * float(period);
  ivec2 cell = ivec2(floor(p));
  vec2 f = fract(p);
  f = f * f * f * (f * (f * 6. - 15.) + 10.);
  ivec2 next = (cell + 1) % period;
  return mix(
    mix(hash(cell, seed), hash(ivec2(next.x, cell.y), seed), f.x),
    mix(hash(ivec2(cell.x, next.y), seed), hash(next, seed), f.x),
    f.y);
}

float cloud(int seed) {
  float sum = 0., weight = .5, total = 0.;
  for (int octave = 0; octave < 5; octave++) {
    sum += weight * bumps(uv, 5 << octave, seed + octave);
    total += weight;
    weight *= .5;
  }
  return clamp((sum / total - .5) * 1.5 + .5, 0., 1.);
}

void main() {
  color = isPaper > .5
    ? vec4(bumps(uv, 107, 1) * .55 + bumps(uv, 48, 2) * .25 + bumps(uv, 243, 3) * .2, bumps(uv, 153, 4), 0., 1.)
    : vec4(cloud(10), cloud(20), cloud(30), cloud(40));
}`;
  const program = createProgram(gl, null, source);
  await program.ready();
  const paint = (size, isPaper) => {
    const layer = createLayer(gl, { blurs: true });
    layer.resize(size, size);
    layer.draw(() => {
      program.use({ isPaper });
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    });
    gl.bindTexture(gl.TEXTURE_2D, layer.texture);
    setSampling(gl, { minify: gl.LINEAR_MIPMAP_LINEAR, wrap: gl.REPEAT });
    return layer.texture;
  };
  return { clouds: paint(256, 0), paper: paint(512, 1) };
}
