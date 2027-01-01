import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrthographicCamera } from '@react-three/drei/core/OrthographicCamera';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { height, planetScale, planets, position, ramp, seededRandom, sunRadius, width } from './clock';
import type { SceneFrame } from './clock';
import * as shaders from './shaders';

type RenderProps = { frame: SceneFrame; onReady: () => void; onFail: () => void };
type BodyProps = { frame: SceneFrame; field: THREE.DataTexture };

function makeField() {
  const random = seededRandom(47);
  const data = new Uint8Array(256 * 256 * 2);
  for (let i = 0; i < data.length; i += 2) data[i] = random() * 256;
  for (let y = 0; y < 256; y++) {
    for (let x = 0; x < 256; x++) {
      data[2 * (y * 256 + x) + 1] = data[2 * (((y + 17) % 256) * 256 + ((x + 37) % 256))];
    }
  }
  const texture = new THREE.DataTexture(data, 256, 256, THREE.RGFormat);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.magFilter = texture.minFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

function cloud(count: number, radius: number, scatter: number) {
  const random = seededRandom(511);
  const points = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const theta = random() * Math.PI * 2;
    const z = 2 * random() - 1;
    const r = radius + random() ** 2 * scatter;
    const circle = r * Math.sqrt(1 - z * z);
    points[i * 3] = circle * Math.cos(theta);
    points[i * 3 + 1] = circle * Math.sin(theta);
    points[i * 3 + 2] = r * z;
  }
  return points;
}

function PlasmaSun({ frame, field }: BodyProps) {
  const wire = useRef<THREE.Mesh<THREE.SphereGeometry, THREE.MeshBasicMaterial>>(null);
  const dust = useRef<THREE.Points<THREE.BufferGeometry, THREE.PointsMaterial>>(null);
  const sparks = useRef<THREE.Points<THREE.BufferGeometry, THREE.PointsMaterial>>(null);
  const globe = useRef<THREE.Group>(null);
  const surface = useRef<THREE.ShaderMaterial>(null);
  const glow = useRef<THREE.ShaderMaterial>(null);
  const particles = useMemo(() => cloud(2200, sunRadius, 1.8), []);
  const atmosphere = useMemo(() => cloud(390, sunRadius + 1, 80), []);
  const uniforms = useMemo(() => ({
    uField: { value: field }, uTime: { value: 0 }, uLight: { value: 1 },
  }), [field]);

  useFrame(({ size }) => {
    const p = frame.progress;
    const mobile = size.width < 480;
    const mesh = wire.current!;
    mesh.visible = p > .13 && p < .46;
    mesh.rotation.set(.2, p * 2.8, -.28);
    mesh.material.opacity = .47 * ramp(p, .13, .23) * (1 - ramp(p, .32, .46));
    const dots = dust.current!;
    dots.visible = p > .24 && p < .60;
    dots.rotation.y = p * 2.6;
    dots.geometry.setDrawRange(0, mobile ? 960 : 2200);
    dots.material.opacity = ramp(p, .24, .38) * (1 - ramp(p, .45, .6));
    dots.scale.setScalar(1.45 - .45 * ramp(p, .24, .45));
    const embers = sparks.current!;
    embers.visible = p > .45;
    embers.rotation.y = frame.time * .02;
    embers.rotation.z = frame.time * .03;
    embers.geometry.setDrawRange(0, mobile ? 155 : 390);
    embers.material.opacity = .58 * ramp(p, .45, .95);
    globe.current!.visible = p > .4;
    globe.current!.scale.setScalar(.001 + ramp(p, .4, .57));
    surface.current!.uniforms.uTime.value = frame.time + p;
    glow.current!.uniforms.uTime.value = frame.time + p;
    glow.current!.uniforms.uLight.value = .68 + .32 * ramp(p, .85, 1);
  });

  return <>
    <mesh ref={wire}>
      <sphereGeometry args={[sunRadius, 18, 12]} />
      <meshBasicMaterial wireframe transparent depthWrite={false} color="#55c8ff" />
    </mesh>
    <points ref={dust}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[particles, 3]} />
      </bufferGeometry>
      <pointsMaterial size={1.35} color="#7cdfff" transparent depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
    <points ref={sparks}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[atmosphere, 3]} />
      </bufferGeometry>
      <pointsMaterial size={1.2} color="#97deff" transparent depthWrite={false} />
    </points>
    <group ref={globe} scale={.001}>
      <mesh scale={sunRadius}>
        <sphereGeometry args={[1, 72, 48]} />
        <shaderMaterial ref={surface} uniforms={uniforms} vertexShader={shaders.vertex} fragmentShader={shaders.plasma} />
      </mesh>
      <mesh scale={sunRadius} position={[0, 0, -1]}>
        <planeGeometry args={[3.2, 3.2]} />
        <shaderMaterial ref={glow} uniforms={uniforms} vertexShader={shaders.vertex}
          fragmentShader={shaders.corona} transparent depthWrite={false} />
      </mesh>
    </group>
  </>;
}

function rgb(hex: string) {
  return new THREE.Vector3(...new THREE.Color(hex).convertLinearToSRGB().toArray());
}

function Planet({ frame, field, index }: BodyProps & { index: number }) {
  const group = useRef<THREE.Group>(null);
  const material = useRef<THREE.ShaderMaterial>(null);
  const planet = planets[index];
  const uniforms = useMemo(() => ({
    uField: { value: field }, uSun: { value: new THREE.Vector3() },
    uTime: { value: 0 }, uKind: { value: index },
    uBase: { value: rgb(planet.base) }, uLight: { value: rgb(planet.light) },
  }), [field, planet, index]);
  useFrame(() => {
    const { x, y } = position(index, frame.time);
    const size = planetScale(index, frame.progress);
    group.current!.position.set(x, -y, 80);
    group.current!.scale.setScalar(planet.radius * size);
    group.current!.visible = size > 0;
    material.current!.uniforms.uTime.value = frame.time;
    material.current!.uniforms.uSun.value.set(-x, y, 120);
  });
  return <group ref={group}>
    <mesh>
      <sphereGeometry args={[1, 44, 28]} />
      <shaderMaterial ref={material} uniforms={uniforms} vertexShader={shaders.vertex} fragmentShader={shaders.planet} />
    </mesh>
    {planet.id === 'projects' &&
      <mesh rotation={[-1.28, 0, .40, 'ZXY']}>
        <ringGeometry args={[1.18, 1.92, 96]} />
        <shaderMaterial vertexShader={shaders.vertex} fragmentShader={shaders.rings}
          side={THREE.DoubleSide} transparent depthWrite={false} />
      </mesh>}
  </group>;
}

function Scene({ frame, onReady, onFail }: RenderProps) {
  const field = useMemo(() => makeField(), []);
  const invalidate = useThree(state => state.invalidate);
  const renderer = useThree(state => state.gl);
  useEffect(() => {
    const canvas = renderer.domElement;
    canvas.addEventListener('webglcontextlost', onFail);
    frame.bind(invalidate);
    invalidate();
    let raf = requestAnimationFrame(() => { raf = requestAnimationFrame(onReady); });
    return () => {
      frame.bind();
      canvas.removeEventListener('webglcontextlost', onFail);
      cancelAnimationFrame(raf);
      field.dispose();
    };
  }, [frame, field, invalidate, renderer, onFail, onReady]);

  return <>
    <OrthographicCamera makeDefault manual position={[0, 0, 480]}
      left={-width / 2} right={width / 2} top={height / 2} bottom={-height / 2} />
    <PlasmaSun frame={frame} field={field} />
    {planets.map((p, i) => <Planet key={p.id} index={i} frame={frame} field={field} />)}
  </>;
}

export default function SolarRenderer(props: RenderProps) {
  return <Canvas frameloop="demand" dpr={[1, 1.75]} gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}>
    <Scene {...props} />
  </Canvas>;
}

