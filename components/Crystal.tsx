"use client";

import { useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float, Lightformer, MeshTransmissionMaterial, Text } from "@react-three/drei";
import { Color, MathUtils, type Mesh } from "three";

const BG = "#e7e9ed";
const INK = "#0e1014";
const bgColor = new Color(BG);

// The name is real 3D type so the glass can refract it.
function Name({ lines }: { lines: string[] }) {
  const { viewport } = useThree();
  const size = Math.min(viewport.width * 0.15, viewport.height * 0.26);
  return (
    <Text
      font="/fonts/archivo-latin-800-normal.woff"
      fontSize={size}
      lineHeight={0.92}
      letterSpacing={-0.03}
      color={INK}
      anchorX="left"
      anchorY="bottom"
      position={[-viewport.width / 2 + viewport.width * 0.04, -viewport.height / 2 + viewport.height * 0.2, -1.5]}
    >
      {lines.join("\n")}
    </Text>
  );
}

function Gem({ still }: { still: boolean }) {
  const ref = useRef<Mesh>(null!);
  const { viewport } = useThree();
  const r = Math.min(viewport.width, viewport.height) * 0.2;

  useFrame((state, dt) => {
    if (still) return;
    const m = ref.current;
    // drift toward the cursor, tilt with it, and keep a slow idle spin
    m.position.x = MathUtils.damp(m.position.x, viewport.width * 0.02 + state.pointer.x * viewport.width * 0.3, 2.5, dt);
    m.position.y = MathUtils.damp(m.position.y, -viewport.height * 0.04 + state.pointer.y * viewport.height * 0.25, 2.5, dt);
    m.rotation.x = MathUtils.damp(m.rotation.x, -state.pointer.y * 0.8, 3, dt);
    m.rotation.y += dt * 0.25 + state.pointer.x * dt * 0.6;
  });

  return (
    <Float speed={still ? 0 : 1.4} rotationIntensity={0.4} floatIntensity={0.6}>
      <mesh ref={ref} position={[viewport.width * 0.02, 0, 1]} scale={r}>
        <icosahedronGeometry args={[1, 0]} />
        <MeshTransmissionMaterial
          backside
          backsideThickness={0.3}
          samples={6}
          resolution={512}
          thickness={1.1}
          roughness={0.02}
          ior={1.55}
          chromaticAberration={0.35}
          anisotropicBlur={0.04}
          distortion={0.12}
          distortionScale={0.4}
          temporalDistortion={still ? 0 : 0.08}
          background={bgColor}
          color="#ffffff"
        />
      </mesh>
    </Float>
  );
}

export default function Crystal({ name, still }: { name: string; still: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 10], fov: 32 }}
      gl={{ antialias: true }}
      fallback={<p className="wide p-8 text-6xl">{name}</p>}
    >
      <color attach="background" args={[BG]} />
      <Name lines={name.split(" ")} />
      <Gem still={still} />
      {/* studio lighting built from light panels: no HDRI download */}
      <Environment resolution={256}>
        <Lightformer intensity={1.2} position={[0, 5, -6]} scale={[10, 0.6, 1]} />
        <Lightformer intensity={0.8} position={[-6, 1, 2]} rotation-y={Math.PI / 2} scale={[8, 0.5, 1]} />
        <Lightformer intensity={0.8} position={[6, -2, 2]} rotation-y={-Math.PI / 2} scale={[8, 0.5, 1]} color="#c7d2ff" />
        <Lightformer form="ring" intensity={2} position={[2, 3, 6]} scale={1.2} />
      </Environment>
    </Canvas>
  );
}
