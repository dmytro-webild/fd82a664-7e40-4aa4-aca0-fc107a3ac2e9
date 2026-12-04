import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { extrudeProfile, lathe, placed, finishes, useParts } from "@/components/kit/codeModel";

export default function ButterflyEvolutionModel() {
  const groupRef = useRef<THREE.Group>(null);
  const butterflyGroupRef = useRef<THREE.Group>(null);
  const leftForewingRef = useRef<THREE.Group>(null);
  const rightForewingRef = useRef<THREE.Group>(null);
  const leftHindwingRef = useRef<THREE.Group>(null);
  const rightHindwingRef = useRef<THREE.Group>(null);
  const particleGroupRef = useRef<THREE.Points>(null);

  const progressRef = useRef(0);

  // 1. Materials for Evolved Butterfly with vibrant #FF3131 brand accents
  const mats = useParts(() => {
    const base = finishes("#FF3131");
    const armorMat = new THREE.MeshStandardMaterial({
      name: "paint",
      color: new THREE.Color("#16171d"),
      roughness: 0.25,
      metalness: 0.8,
    });
    const accentSignal = new THREE.MeshPhysicalMaterial({
      name: "signal",
      color: new THREE.Color("#FF3131"),
      emissive: new THREE.Color("#FF3131"),
      emissiveIntensity: 3.5,
      roughness: 0.1,
      metalness: 0.9,
      clearcoat: 1,
    });
    const alloyMat = new THREE.MeshStandardMaterial({
      name: "alloy",
      color: new THREE.Color("#2a2b34"),
      roughness: 0.2,
      metalness: 0.9,
    });
    const chromeMat = new THREE.MeshStandardMaterial({
      name: "chrome",
      color: new THREE.Color("#f0f2fa"),
      roughness: 0.08,
      metalness: 0.95,
    });
    const wingMembraneMat = new THREE.MeshPhysicalMaterial({
      name: "wing",
      color: new THREE.Color("#0d0e12"),
      roughness: 0.15,
      metalness: 0.7,
      clearcoat: 1,
      clearcoatRoughness: 0.05,
      side: THREE.DoubleSide,
    });

    return {
      ...base,
      armor: armorMat,
      signal: accentSignal,
      alloy: alloyMat,
      chrome: chromeMat,
      wingMembrane: wingMembraneMat,
    };
  }, []);

  // 2. Geometries for Majestic Evolved Butterfly
  const geos = useParts(() => {
    // Head & Compound Eyes
    const bHeadGeo = new THREE.SphereGeometry(0.16, 20, 20);
    const eyeGeo = placed(new THREE.SphereGeometry(0.075, 16, 16), {
      scale: [1, 1.25, 0.85],
    });

    // Antenna Curve
    const antennaCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.09, 0.28, 0.12),
      new THREE.Vector3(0.22, 0.6, 0.28),
      new THREE.Vector3(0.35, 0.82, 0.4),
    ]);
    const antennaGeo = new THREE.TubeGeometry(antennaCurve, 28, 0.014, 8, false);
    const antennaTipGeo = placed(new THREE.SphereGeometry(0.035, 12, 12), {
      position: [0.35, 0.82, 0.4],
    });

    // Butterfly Thorax & Abdomen
    const bThoraxGeo = lathe([
      [0.001, 0.32],
      [0.2, 0.2],
      [0.24, 0],
      [0.2, -0.22],
      [0.001, -0.32],
    ], 24);

    const bAbdomenGeo = lathe([
      [0.001, 0],
      [0.15, -0.16],
      [0.18, -0.42],
      [0.14, -0.8],
      [0.07, -1.1],
      [0.001, -1.25],
    ], 24);

    // Forewings (Upper Wings)
    const forewingShape = new THREE.Shape();
    forewingShape.moveTo(0, 0);
    forewingShape.lineTo(0.35, 0.65);
    forewingShape.quadraticCurveTo(1.0, 1.6, 1.75, 1.85);
    forewingShape.quadraticCurveTo(2.25, 1.8, 2.25, 1.35);
    forewingShape.quadraticCurveTo(2.05, 0.65, 1.4, 0.12);
    forewingShape.quadraticCurveTo(0.75, -0.28, 0, 0);

    const forewingMembraneGeo = extrudeProfile(forewingShape, 0.016, 0.002);

    // Intricate 3D Vein Accent Tubes (#FF3131)
    const veinCurve1 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0.012),
      new THREE.Vector3(0.65, 0.75, 0.012),
      new THREE.Vector3(1.5, 1.4, 0.012),
      new THREE.Vector3(2.1, 1.65, 0.012),
    ]);
    const veinCurve2 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.55, 0.65, 0.012),
      new THREE.Vector3(1.2, 0.88, 0.012),
      new THREE.Vector3(1.95, 0.98, 0.012),
    ]);
    const veinCurve3 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.85, 0.45, 0.012),
      new THREE.Vector3(1.4, 0.38, 0.012),
      new THREE.Vector3(1.85, 0.32, 0.012),
    ]);
    const vein1Geo = new THREE.TubeGeometry(veinCurve1, 32, 0.022, 6, false);
    const vein2Geo = new THREE.TubeGeometry(veinCurve2, 24, 0.016, 6, false);
    const vein3Geo = new THREE.TubeGeometry(veinCurve3, 24, 0.016, 6, false);

    // Hindwings (Lower Wings with Tail Extension)
    const hindwingShape = new THREE.Shape();
    hindwingShape.moveTo(0, 0);
    hindwingShape.quadraticCurveTo(0.75, -0.16, 1.45, -0.48);
    hindwingShape.quadraticCurveTo(1.72, -0.95, 1.4, -1.42);
    hindwingShape.quadraticCurveTo(1.0, -1.7, 0.55, -1.75);
    // Tail extension
    hindwingShape.quadraticCurveTo(0.42, -2.0, 0.38, -2.25);
    hindwingShape.quadraticCurveTo(0.3, -1.95, 0.26, -1.6);
    hindwingShape.quadraticCurveTo(0.06, -0.85, 0, 0);

    const hindwingMembraneGeo = extrudeProfile(hindwingShape, 0.016, 0.002);

    const hVeinCurve1 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0.012),
      new THREE.Vector3(0.65, -0.55, 0.012),
      new THREE.Vector3(1.2, -1.1, 0.012),
    ]);
    const hVeinCurve2 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0.012),
      new THREE.Vector3(0.38, -0.95, 0.012),
      new THREE.Vector3(0.38, -1.95, 0.012),
    ]);
    const hVein1Geo = new THREE.TubeGeometry(hVeinCurve1, 24, 0.018, 6, false);
    const hVein2Geo = new THREE.TubeGeometry(hVeinCurve2, 24, 0.018, 6, false);

    // Freedom Flight Particles
    const particleCount = 260;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 0.6 + Math.random() * 2.2;
      particlePositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      particlePositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      particlePositions[i * 3 + 2] = r * Math.cos(phi);
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));

    return {
      bHeadGeo,
      eyeGeo,
      antennaGeo,
      antennaTipGeo,
      bThoraxGeo,
      bAbdomenGeo,
      forewingMembraneGeo,
      vein1Geo,
      vein2Geo,
      vein3Geo,
      hindwingMembraneGeo,
      hVein1Geo,
      hVein2Geo,
      particleGeo,
    };
  }, []);

  // Frame update for scroll-synced Butterfly evolution
  useFrame((state, delta) => {
    if (typeof window === "undefined") return;

    const scrollMax = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const targetP = Math.min(1, Math.max(0, window.scrollY / scrollMax));

    const dt = Math.min(delta, 0.1);
    progressRef.current += (targetP - progressRef.current) * Math.min(1, dt * 5);
    const p = progressRef.current;
    const time = state.clock.getElapsedTime();

    if (groupRef.current) {
      // Free soaring 360-degree yaw rotation on scroll
      groupRef.current.rotation.y = time * 0.22 + p * Math.PI * 2;
      groupRef.current.position.y = Math.sin(time * 1.5) * 0.12;
    }

    if (butterflyGroupRef.current) {
      // Flight Banking & Pitch Angle
      const pitch = Math.sin(time * 1.2) * 0.1 + (p - 0.5) * 0.35;
      butterflyGroupRef.current.rotation.x = pitch;

      // Dynamic Wing Flapping
      const flapSpeed = 4.0 + p * 3.5;
      const baseWingSpread = 0.4 + p * 0.85;
      const flapOscillation = Math.sin(time * flapSpeed) * 0.35;

      const leftAngle = baseWingSpread + flapOscillation;
      const rightAngle = -(baseWingSpread + flapOscillation);

      if (leftForewingRef.current) leftForewingRef.current.rotation.y = leftAngle;
      if (rightForewingRef.current) rightForewingRef.current.rotation.y = rightAngle;
      if (leftHindwingRef.current) leftHindwingRef.current.rotation.y = leftAngle * 0.85;
      if (rightHindwingRef.current) rightHindwingRef.current.rotation.y = rightAngle * 0.85;
    }

    // Swirling Particle Aura Vortex
    if (particleGroupRef.current) {
      particleGroupRef.current.rotation.y = -time * 0.35;
      particleGroupRef.current.scale.setScalar(0.9 + p * 0.8);
    }
  });

  return (
    <group ref={groupRef} name="butterfly-evolution-root">
      <group ref={butterflyGroupRef} name="butterfly-evolution-assembly">
        {/* Head & Sensory Apparatus */}
        <mesh geometry={geos.bHeadGeo} material={mats.armor} position={[0, 0.4, 0.1]} />
        <mesh geometry={geos.eyeGeo} material={mats.signal} position={[-0.11, 0.44, 0.19]} rotation={[0, -0.3, 0]} />
        <mesh geometry={geos.eyeGeo} material={mats.signal} position={[0.11, 0.44, 0.19]} rotation={[0, 0.3, 0]} />

        {/* Antennae */}
        <mesh geometry={geos.antennaGeo} material={mats.chrome} position={[-0.05, 0.5, 0.16]} rotation={[0.2, -0.3, 0]} />
        <mesh geometry={geos.antennaTipGeo} material={mats.signal} position={[-0.05, 0.5, 0.16]} rotation={[0.2, -0.3, 0]} />
        <mesh geometry={geos.antennaGeo} material={mats.chrome} position={[0.05, 0.5, 0.16]} rotation={[0.2, 0.3, 0]} scale={[-1, 1, 1]} />
        <mesh geometry={geos.antennaTipGeo} material={mats.signal} position={[0.05, 0.5, 0.16]} rotation={[0.2, 0.3, 0]} scale={[-1, 1, 1]} />

        {/* Thorax */}
        <mesh geometry={geos.bThoraxGeo} material={mats.armor} position={[0, 0.1, 0]} />

        {/* Abdomen */}
        <mesh geometry={geos.bAbdomenGeo} material={mats.alloy} position={[0, -0.16, -0.05]} />

        {/* WINGS ASSEMBLY */}
        {/* Left Forewing */}
        <group ref={leftForewingRef} position={[-0.09, 0.19, 0.05]}>
          <mesh geometry={geos.forewingMembraneGeo} material={mats.wingMembrane} />
          <mesh geometry={geos.vein1Geo} material={mats.signal} />
          <mesh geometry={geos.vein2Geo} material={mats.signal} />
          <mesh geometry={geos.vein3Geo} material={mats.signal} />
        </group>

        {/* Right Forewing */}
        <group ref={rightForewingRef} position={[0.09, 0.19, 0.05]} scale={[-1, 1, 1]}>
          <mesh geometry={geos.forewingMembraneGeo} material={mats.wingMembrane} />
          <mesh geometry={geos.vein1Geo} material={mats.signal} />
          <mesh geometry={geos.vein2Geo} material={mats.signal} />
          <mesh geometry={geos.vein3Geo} material={mats.signal} />
        </group>

        {/* Left Hindwing */}
        <group ref={leftHindwingRef} position={[-0.07, 0.03, 0.02]}>
          <mesh geometry={geos.hindwingMembraneGeo} material={mats.wingMembrane} />
          <mesh geometry={geos.hVein1Geo} material={mats.signal} />
          <mesh geometry={geos.hVein2Geo} material={mats.signal} />
        </group>

        {/* Right Hindwing */}
        <group ref={rightHindwingRef} position={[0.07, 0.03, 0.02]} scale={[-1, 1, 1]}>
          <mesh geometry={geos.hindwingMembraneGeo} material={mats.wingMembrane} />
          <mesh geometry={geos.hVein1Geo} material={mats.signal} />
          <mesh geometry={geos.hVein2Geo} material={mats.signal} />
        </group>
      </group>

      {/* Freedom Energy Particles */}
      <points ref={particleGroupRef} geometry={geos.particleGeo}>
        <pointsMaterial
          size={0.038}
          color={new THREE.Color("#FF3131")}
          transparent
          opacity={0.8}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}
