"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import * as THREE from "three";
import { Planet } from "./data";

const SUN_COLOR = "#f97316";
const DISTANCE_SCALE = 0.004; // scales millions of km into scene units
const RADIUS_SCALE = 0.04; // scales planet radius into scene units
const SUN_RADIUS = 2.5;

type SolarSystemCanvasProps = {
  planets: Planet[];
  speedMultiplier: number;
  showOrbits: boolean;
  selectedPlanet?: string;
  onSelectPlanet?: (planet: string) => void;
};

function PlanetMesh({
  planet,
  speedMultiplier,
  showOrbits,
  isSelected,
  onSelectPlanet,
}: {
  planet: Planet;
  speedMultiplier: number;
  showOrbits: boolean;
  isSelected: boolean;
  onSelectPlanet?: (planet: string) => void;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const highlightRef = useRef<THREE.Mesh>(null);
  const baseRadius = useMemo(() => Math.max(planet.radius * RADIUS_SCALE, 0.12), [planet.radius]);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const elapsed = clock.getElapsedTime();
    const normalizedPeriod = planet.orbitalPeriod || 1;
    const angle = (elapsed * speedMultiplier * 2 * Math.PI) / normalizedPeriod;
    const distance = planet.distance * DISTANCE_SCALE;
    meshRef.current.position.set(Math.cos(angle) * distance, 0, Math.sin(angle) * distance);
    meshRef.current.rotation.y += (0.02 * speedMultiplier) / Math.max(Math.abs(planet.rotationPeriod), 0.2);

    if (highlightRef.current) {
      highlightRef.current.position.copy(meshRef.current.position);
      const pulse = 1 + (Math.sin(elapsed * 3) + 1) * 0.1;
      highlightRef.current.scale.setScalar(pulse);
    }
  });

  const handlePointerDown = () => {
    onSelectPlanet?.(planet.name);
  };

  return (
    <>
      {showOrbits && (
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[planet.distance * DISTANCE_SCALE - 0.01, planet.distance * DISTANCE_SCALE + 0.01, 128]} />
          <meshBasicMaterial color={"#4b5563"} side={THREE.DoubleSide} transparent opacity={0.35} />
        </mesh>
      )}
      <mesh ref={meshRef} onPointerDown={handlePointerDown} onPointerOver={() => onSelectPlanet?.(planet.name)}>
        <sphereGeometry args={[baseRadius, 64, 64]} />
        <meshStandardMaterial color={planet.color} emissive={isSelected ? planet.color : "#000000"} emissiveIntensity={isSelected ? 0.4 : 0} />
      </mesh>
      {isSelected && (
        <mesh ref={highlightRef}>
          <sphereGeometry args={[baseRadius * 1.4, 32, 32]} />
          <meshBasicMaterial color={planet.color} transparent opacity={0.12} />
        </mesh>
      )}
    </>
  );
}

function AsteroidBelt() {
  const beltRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const pseudoRandom = (seed: number) => {
      // Simple, deterministic pseudo random generator based on sine wave hashing
      const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
      return x - Math.floor(x);
    };
    const count = 1200;
    const arr = new Float32Array(count * 3);
    const innerRadius = 370 * DISTANCE_SCALE;
    const outerRadius = 500 * DISTANCE_SCALE;
    for (let i = 0; i < count; i++) {
      const radius = innerRadius + pseudoRandom(i * 3) * (outerRadius - innerRadius);
      const angle = pseudoRandom(i * 3 + 1) * Math.PI * 2;
      arr[i * 3] = Math.cos(angle) * radius;
      arr[i * 3 + 1] = (pseudoRandom(i * 3 + 2) - 0.5) * 0.08;
      arr[i * 3 + 2] = Math.sin(angle) * radius;
    }
    return arr;
  }, []);

  useFrame(({ clock }) => {
    if (!beltRef.current) return;
    const time = clock.getElapsedTime();
    beltRef.current.rotation.z = time * 0.02;
  });

  return (
    <points ref={beltRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#d97706" transparent opacity={0.6} />
    </points>
  );
}

export function SolarSystemCanvas({
  planets,
  speedMultiplier,
  showOrbits,
  selectedPlanet,
  onSelectPlanet,
}: SolarSystemCanvasProps) {
  return (
    <Canvas
      camera={{ position: [0, 25, 45], fov: 55 }}
      shadows
      className="rounded-3xl bg-gradient-to-b from-black via-zinc-900 to-black"
    >
      <Suspense fallback={null}>
        <color attach="background" args={["#030712"]} />
        <ambientLight intensity={0.2} />
        <pointLight position={[0, 0, 0]} intensity={4} color={SUN_COLOR} />
        <pointLight position={[0, -40, -20]} intensity={2} color="#fbbf24" />

        <mesh>
          <sphereGeometry args={[SUN_RADIUS, 96, 96]} />
          <meshStandardMaterial emissive={SUN_COLOR} emissiveIntensity={1.6} color={SUN_COLOR} />
        </mesh>

        {planets.map((planet) => (
          <PlanetMesh
            key={planet.name}
            planet={planet}
            speedMultiplier={speedMultiplier}
            showOrbits={showOrbits}
            isSelected={selectedPlanet === planet.name}
            onSelectPlanet={onSelectPlanet}
          />
        ))}

        <AsteroidBelt />
        <Stars radius={120} depth={80} count={5000} factor={2} saturation={0} fade speed={0.8} />
        <OrbitControls enablePan={false} minDistance={12} maxDistance={120} />
      </Suspense>
    </Canvas>
  );
}
