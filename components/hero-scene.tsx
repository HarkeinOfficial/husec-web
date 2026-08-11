"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sparkles, Environment, MeshDistortMaterial, Float } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";

function FracturedCore() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.12;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.15) * 0.12;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Outer faceted shell */}
      <mesh>
        <icosahedronGeometry args={[1.4, 1]} />
        <MeshDistortMaterial
          color="#A78BFA"
          emissive="#A78BFA"
          emissiveIntensity={0.35}
          roughness={0.15}
          metalness={0.6}
          distort={0.22}
          speed={1.1}
          wireframe
        />
      </mesh>

      {/* Inner glowing ember core */}
      <mesh scale={0.55}>
        <icosahedronGeometry args={[1.4, 0]} />
        <meshBasicMaterial color="#FFD9A0" transparent opacity={0.55} />
      </mesh>
    </group>
  );
}

function OrbitRing() {
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.05;
    }
  });

  return (
    <mesh ref={ringRef} rotation={[Math.PI / 2.4, 0, 0]}>
      <torusGeometry args={[2.4, 0.004, 8, 128]} />
      <meshBasicMaterial color="#A78BFA" transparent opacity={0.35} />
    </mesh>
  );
}

function Scene() {
  return (
    <>
      <color attach="background" args={["#0D0D14"]} />
      <fog attach="fog" args={["#0D0D14", 4, 11]} />

      <ambientLight intensity={0.3} />
      <pointLight position={[3, 3, 3]} intensity={1.4} color="#A78BFA" />
      <pointLight position={[-3, -2, -2]} intensity={0.7} color="#FFD9A0" />

      <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.5}>
        <FracturedCore />
      </Float>

      <OrbitRing />

      <Sparkles count={90} scale={4.5} size={2} speed={0.25} color="#A78BFA" opacity={0.6} />
      <Sparkles count={40} scale={3} size={1.4} speed={0.15} color="#FFD9A0" opacity={0.5} />

      <Environment preset="night" />

      <EffectComposer>
        <Bloom intensity={0.85} luminanceThreshold={0.15} luminanceSmoothing={0.9} mipmapBlur />
        <Vignette eskil={false} offset={0.2} darkness={0.65} />
      </EffectComposer>
    </>
  );
}

export function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 42 }}
      dpr={[1, 1.8]}
      gl={{ antialias: true }}
    >
      <Suspense fallback={null}>
        <Scene />
      </Suspense>
    </Canvas>
  );
}