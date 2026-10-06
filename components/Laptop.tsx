"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Float, Lightformer, RoundedBox } from "@react-three/drei";
import { CanvasTexture, MathUtils, SRGBColorSpace, type Group } from "three";

const ALU = "#c9ccd2";

// Terminal screen drawn on a 2D canvas, re-rendered only when the typed length changes.
function useTerminal(lines: string[]) {
  return useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 1024;
    c.height = 640;
    const ctx = c.getContext("2d")!;
    const tex = new CanvasTexture(c);
    tex.colorSpace = SRGBColorSpace;
    tex.anisotropy = 8;
    const full = lines.join("\n");

    const draw = (chars: number, caretOn: boolean) => {
      const key = chars * 2 + (caretOn ? 1 : 0);
      if (key === tex.userData.key) return;
      tex.userData.key = key;
      ctx.fillStyle = "#0c0f14";
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.font = "26px ui-monospace, Menlo, Consolas, monospace";
      ctx.textBaseline = "top";
      const shown = full.slice(0, chars).split("\n");
      shown.forEach((l, i) => {
        ctx.fillStyle = l.startsWith("$") ? "#7dd3fc" : "#e5e7eb";
        ctx.fillText(l, 48, 40 + i * 38);
      });
      if (caretOn) {
        const lastLine = shown[shown.length - 1] ?? "";
        ctx.fillStyle = "#e5e7eb";
        ctx.fillRect(48 + ctx.measureText(lastLine).width + 4, 40 + (shown.length - 1) * 38, 14, 28);
      }
      tex.needsUpdate = true;
    };
    return { tex, draw, total: full.length };
  }, [lines]);
}

function Laptop({ lines, still }: { lines: string[]; still: boolean }) {
  const root = useRef<Group>(null!);
  const lid = useRef<Group>(null!);
  const term = useTerminal(lines);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    lid.current.rotation.x = still ? -0.25 : MathUtils.damp(lid.current.rotation.x, t > 0.4 ? -0.25 : 1.55, 3, dt);
    root.current.rotation.y = MathUtils.damp(root.current.rotation.y, -0.35 + state.pointer.x * 0.5, 2.5, dt);
    root.current.rotation.x = MathUtils.damp(root.current.rotation.x, 0.1 - state.pointer.y * 0.15, 2.5, dt);
    const typed = still ? term.total : Math.max(0, Math.floor((t - 1.4) * 30));
    term.draw(Math.min(typed, term.total), Math.floor(t * 2) % 2 === 0);
  });

  return (
    <group ref={root} position={[0, -0.6, 0]}>
      {/* base */}
      <RoundedBox args={[3.2, 0.12, 2.2]} radius={0.05} smoothness={4}>
        <meshStandardMaterial color={ALU} metalness={0.7} roughness={0.3} />
      </RoundedBox>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.061, -0.25]}>
        <planeGeometry args={[2.9, 1.15]} />
        <meshStandardMaterial color="#1b1e24" roughness={0.6} />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.061, 0.72]}>
        <planeGeometry args={[1.15, 0.62]} />
        <meshStandardMaterial color="#b9bcc2" metalness={0.6} roughness={0.25} />
      </mesh>
      {/* lid, hinged at the back edge */}
      <group ref={lid} position={[0, 0.06, -1.08]} rotation-x={still ? -0.25 : 1.55}>
        <RoundedBox args={[3.2, 2.1, 0.07]} radius={0.04} smoothness={4} position={[0, 1.05, 0]}>
          <meshStandardMaterial color={ALU} metalness={0.7} roughness={0.3} />
        </RoundedBox>
        <mesh position={[0, 1.07, 0.037]}>
          <planeGeometry args={[3.0, 1.88]} />
          <meshBasicMaterial map={term.tex} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}

// Canvas only; the hero layout and text live in Sections.tsx.
export default function LaptopScene({ lines, still }: { lines: string[]; still: boolean }) {
  return (
    <Canvas camera={{ position: [0, 2.4, 7], fov: 35 }} dpr={[1, 2]}>
      <Float speed={still ? 0 : 1.2} rotationIntensity={0.15} floatIntensity={0.3}>
        <Laptop lines={lines} still={still} />
      </Float>
      <ContactShadows position={[0, -1.2, 0]} opacity={0.35} scale={10} blur={2.6} far={3} />
      {/* studio light panels; the light background keeps the aluminium silver, not black */}
      <Environment resolution={256}>
        <color attach="background" args={["#d9dce1"]} />
        <Lightformer intensity={2} position={[0, 5, -4]} scale={[10, 1, 1]} />
        <Lightformer intensity={1.2} position={[-5, 2, 3]} rotation-y={Math.PI / 2} scale={[6, 2, 1]} />
        <Lightformer intensity={1.2} position={[5, 1, 3]} rotation-y={-Math.PI / 2} scale={[6, 2, 1]} />
        <Lightformer intensity={0.6} position={[0, -3, 5]} scale={[10, 1, 1]} />
      </Environment>
    </Canvas>
  );
}
