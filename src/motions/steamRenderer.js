/** Overall thickness of the steam, from 0 to 1. */
const STEAM_STRENGTH = 1;

const VERTEX_SHADER = `
attribute vec2 corner;
varying vec2 uv;
void main() {
  uv = vec2(corner.x, 1.0 - corner.y);
  gl_Position = vec4(corner * 2.0 - 1.0, 0.0, 1.0);
}`;

// `point` is in burger widths: x from the burger's centre, y from its top.
// The 1.7 x 1.5 frame matches .steam in BurgerStory.module.css.
const FRAGMENT_SHADER = `
precision highp float;
varying vec2 uv;
uniform float time;
uniform vec2 pointer;
uniform vec2 push;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 cell = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(cell), hash(cell + vec2(1.0, 0.0)), f.x),
    mix(hash(cell + vec2(0.0, 1.0)), hash(cell + vec2(1.0, 1.0)), f.x),
    f.y);
}

float billow(vec2 p) {
  float total = 0.0;
  float weight = 0.5;
  for (int octave = 0; octave < 4; octave++) {
    total += weight * noise(p);
    p = mat2(1.6, 1.2, -1.2, 1.6) * p;
    weight *= 0.5;
  }
  return total;
}

void main() {
  vec2 point = vec2((uv.x - 0.5) * 1.7, uv.y * 1.5 - 0.55);
  vec2 fromPointer = point - pointer;
  point -= push * exp(-dot(fromPointer, fromPointer) * 9.0);

  float rise = 0.95 - point.y;
  // The offset keeps clear of the noise's flat area around zero.
  vec2 flow = vec2(point.x * 2.0 + 31.7, point.y * 1.45 + time * 0.26 + 17.3);
  vec2 swirl = vec2(billow(flow + time * 0.05), billow(flow + 5.2 - time * 0.04));
  vec2 position = flow + 2.4 * swirl;
  float body = billow(position);

  float column = exp(-pow(point.x / (0.34 + rise * 0.12), 2.0) * 1.5);
  float fade = smoothstep(0.1, 0.5, rise) * (1.0 - smoothstep(0.8, 1.45, rise));
  float density = smoothstep(0.32, 0.6, body) * column * fade;

  // Thinner in front of the burger, so the food stays clear.
  vec2 fromBun = (point - vec2(0.0, 0.62)) / vec2(0.52, 0.52);
  density *= mix(0.22, 1.0, smoothstep(0.75, 1.15, length(fromBun)));

  float light = smoothstep(-0.09, 0.09, body - billow(position + vec2(0.14, 0.18)));
  vec3 color = mix(vec3(0.56, 0.68, 0.92), vec3(1.0), light);
  float edge = smoothstep(0.0, 0.12, uv.x) * smoothstep(0.0, 0.12, 1.0 - uv.x);
  float alpha = density * edge * ${STEAM_STRENGTH.toFixed(2)};
  gl_FragColor = vec4(color * alpha, alpha);
}`;

function compileShader(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return shader;
}

/**
 * Draws steam on a transparent canvas. Returns null when WebGL is unavailable,
 * which leaves the page without steam but otherwise intact.
 */
export function createSteamRenderer(canvas) {
  const gl = canvas.getContext("webgl", { powerPreference: "low-power" });
  if (!gl) return null;

  const program = gl.createProgram();
  gl.attachShader(program, compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER));
  gl.attachShader(program, compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  const cornerBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, cornerBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, "corner");
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);

  const uniforms = {
    time: gl.getUniformLocation(program, "time"),
    pointer: gl.getUniformLocation(program, "pointer"),
    push: gl.getUniformLocation(program, "push"),
  };

  return {
    draw({ seconds, pointer, push }) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(uniforms.time, seconds);
      gl.uniform2f(uniforms.pointer, pointer.x, pointer.y);
      gl.uniform2f(uniforms.push, push.x, push.y);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    },
    dispose() {
      gl.deleteBuffer(cornerBuffer);
      gl.deleteProgram(program);
    },
  };
}
