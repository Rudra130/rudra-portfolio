// Linear filtering interpolates x and y. The texture's two channels contain adjacent
// z slices, so each octave of 3D value noise needs just one lookup.
const field = /* glsl */ `
  uniform sampler2D uField;
  uniform float uTime;
  varying vec3 vSurface;
  float sampleField(vec3 point) {
    vec3 cell = floor(point);
    vec3 f = fract(point);
    f = f * f * (3.0 - 2.0 * f);
    vec2 uv = cell.xy + vec2(37.0, 17.0) * cell.z + f.xy;
    vec2 layers = texture2D(uField, (uv + 0.5) / 256.0).rg;
    return mix(layers.x, layers.y, f.z);
  }
  float turbulence(vec3 p) {
    return sampleField(p) * .50 + sampleField(p * 2.05) * .26
        + sampleField(p * 4.18) * .15 + sampleField(p * 8.41) * .09;
  }
`;

export const vertex = /* glsl */ `
  varying vec3 vSurface;
  void main() {
    vSurface = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }
`;

export const plasma = /* glsl */ `
  ${field}
  void main() {
    vec3 n = normalize(vSurface);
    float t = uTime * .13;
    float edge = 1. - max(0., n.z);
    vec3 p = n * 4.;
    p.xz = mat2(cos(t), -sin(t), sin(t), cos(t)) * p.xz;
    vec3 flow = vec3(turbulence(p + t), turbulence(p.yzx - t), turbulence(p.zxy + t));
    vec3 q = p * 1.6 + 2.6 * flow;
    float storm = turbulence(q);
    float filaments = pow(1. - abs(2. * storm - 1.), 11.);
    float cells = sampleField(q * 6.67);
    float heat = .38 + (storm - .5) * 1.25 + .23 * filaments + .23 * (cells - .5);
    heat += .37 * edge * edge + .09 * flow.z;
    vec3 color = mix(vec3(.01,.12,.64), vec3(.04,.56,1.), smoothstep(.09,.52,heat));
    color = mix(color, vec3(.45,.91,1.), smoothstep(.49,.77,heat));
    color = mix(color, vec3(1.), smoothstep(.71,.95,heat));
    color += vec3(.78,.42,.2) * pow(edge, 4.);
    gl_FragColor = vec4(color,1.);
  }
`;

export const corona = /* glsl */ `
  ${field}
  uniform float uLight;
  void main() {
    vec2 p = vSurface.xy;
    float radius = length(p);
    float height = max(0., radius - 1.);
    vec2 dir = p / max(.01,radius);
    float t = uTime * .19;
    float rays = turbulence(vec3(dir * 46., t));
    float streams = turbulence(vec3(p * 12., t * 1.6));
    float arc = turbulence(vec3(dir * 7. + streams * .4, t));
    float limb = exp(-height * 42.);
    float loops = .32 * exp(-abs(height - (arc - .485) * .81) * 132.);
    float light = limb + loops * streams * 2.
      + pow(rays * .93 + streams * .54, 3.) * exp(-height * 12.);
    light *= 1. - smoothstep(.36,.60,height);
    vec3 color = mix(vec3(.03,.31,1.),vec3(.24,.81,1.),min(1.,light));
    color += vec3(.8,.7,.48) * limb;
    gl_FragColor = vec4(color, min(1., light) * uLight);
  }
`;

export const planet = /* glsl */ `
  ${field}
  uniform vec3 uLight;
  uniform vec3 uBase;
  uniform vec3 uSun;
  uniform float uKind;
  void main() {
    vec3 n = normalize(vSurface);
    vec3 p = n;
    float t = uTime * .24;
    p.xz = mat2(cos(t), -sin(t), sin(t), cos(t)) * p.xz;
    float surface = turbulence(p * 4.4);
    float fine = turbulence(p * 12.);
    float pattern;
    if (uKind == 2. || uKind == 3.) {
      float latitude = dot(n.xy, vec2(-.39,.92)) + .075 * (surface - .5);
      pattern = .5 + .2 * sin(latitude * 21.) + .17 * sin(latitude * 74.) + .36 * (fine - .5);
    } else {
      pattern = smoothstep(.30,.71,surface) * .82 + .24 * (fine - .5);
    }
    vec3 albedo = mix(uBase, uLight, pattern);
    float sun = max(0., dot(n,normalize(uSun)));
    float edge = 1. - max(n.z,0.);
    vec3 color = albedo * (.105 + .98 * sqrt(sun));
    color += uLight * (.19 + .59 * sun) * pow(edge, 2.3);
    color += vec3(.017,.026,.059);
    gl_FragColor = vec4(color,1.);
  }
`;

export const rings = /* glsl */ `
  varying vec3 vSurface;
  void main() {
    float r = length(vSurface.xy);
    float band = smoothstep(1.2,1.33,r) * (1. - smoothstep(1.73,1.90,r));
    float gap = smoothstep(.012,.03,abs(r-1.64));
    float light = .74 + .24 * sin(r * 65.);
    gl_FragColor = vec4(mix(vec3(.63,.43,.27),vec3(1.,.93,.76),light),band * gap * light);
  }
`;

