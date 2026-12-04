import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { extrudeProfile, lathe, placed, finishes, useParts } from "@/components/kit/codeModel";

export default function CaterpillarToButterflyModel() {
  const groupRef = useRef<THREE.Group>(null);
  const caterpillarGroupRef = useRef<THREE.Group>(null);
  const caterpillarSegmentsRef = useRef<(THREE.Group | null)[]>([]);
  const chrysalisGroupRef = useRef<THREE.Group>(null);
  const chrysalisLeftShellRef = useRef<THREE.Group>(null);
  const chrysalisRightShellRef = useRef<THREE.Group>(null);
  const butterflyGroupRef = useRef<THREE.Group>(null);
  const leftForewingRef = useRef<THREE.Group>(null);
  const rightForewingRef = useRef<THREE.Group>(null);
  const leftHindwingRef = useRef<THREE.Group>(null);
  const rightHindwingRef = useRef<THREE.Group>(null);
  const particleGroupRef = useRef<THREE.Points>(null);

  const progressRef = useRef(0);

  // 1. Define materials using Webild codeModel finishes + custom #FF3131 brand accents
  const mats = useParts(() => {
    const base = finishes("#FF3131");
    const armorMat = new THREE.MeshStandardMaterial({
      name: "paint",
      color: new THREE.Color("#1e1e24"),
      roughness: 0.35,
      metalness: 0.7,
    });
    const accentSignal = new THREE.MeshPhysicalMaterial({
      name: "signal",
      color: new THREE.Color("#FF3131"),
      emissive: new THREE.Color("#FF3131"),
      emissiveIntensity: 2.2,
      roughness: 0.2,
      metalness: 0.8,
      clearcoat: 1,
    });
    const alloyMat = new THREE.MeshStandardMaterial({
      name: "alloy",
      color: new THREE.Color("#363840"),
      roughness: 0.25,
      metalness: 0.9,
    });
    const chromeMat = new THREE.MeshStandardMaterial({
      name: "chrome",
      color: new THREE.Color("#e2e4ed"),
      roughness: 0.1,
      metalness: 0.95,
    });
    const wingMembraneMat = new THREE.MeshPhysicalMaterial({
      name: "wing",
      color: new THREE.Color("#111216"),
      roughness: 0.2,
      metalness: 0.6,
      clearcoat: 1,
      clearcoatRoughness: 0.1,
      side: THREE.DoubleSide,
    });
    const chrysalisMat = new THREE.MeshPhysicalMaterial({
      name: "chrysalis",
      color: new THREE.Color("#181920"),
      roughness: 0.25,
      metalness: 0.75,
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
      chrysalis: chrysalisMat,
    };
  }, []);

  // 2. Geometries for Caterpillar, Chrysalis, Butterfly & Particles
  const geos = useParts(() => {
    // A. Caterpillar Segment Shell
    const segShape = new THREE.Shape();
    segShape.moveTo(-0.45, -0.2);
    segShape.quadraticCurveTo(-0.55, 0.1, -0.4, 0.38);
    segShape.quadraticCurveTo(0, 0.52, 0.4, 0.38);
    segShape.quadraticCurveTo(0.55, 0.1, 0.45, -0.2);
    segShape.quadraticCurveTo(0, -0.3, -0.45, -0.2);

    const segmentShellGeo = extrudeProfile(segShape, 0.24, 0.02);

    // Spiracle (side glowing rings)
    const spiracleGeo = placed(new THREE.TorusGeometry(0.04, 0.015, 12, 16), {
      rotation: [0, Math.PI / 2, 0],
    });

    // Thoracic Leg Claw
    const legCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.06, -0.15, 0.04),
      new THREE.Vector3(0.12, -0.28, -0.02),
    ]);
    const legGeo = new THREE.TubeGeometry(legCurve, 16, 0.025, 8, false);

    // Abdominal Proleg
    const prolegPoints: [number, number][] = [
      [0.08, 0],
      [0.085, -0.12],
      [0.1, -0.18],
      [0.09, -0.2],
      [0, -0.2],
    ];
    const prolegGeo = lathe(prolegPoints, 16);

    // Caterpillar Head & Mandibles
    const headGeo = lathe([
      [0, 0.35],
      [0.28, 0.28],
      [0.42, 0.1],
      [0.45, -0.1],
      [0.35, -0.28],
      [0, -0.32],
    ], 24);

    const mandibleShape = new THREE.Shape();
    mandibleShape.moveTo(0, 0);
    mandibleShape.quadraticCurveTo(0.1, 0.05, 0.15, -0.12);
    mandibleShape.quadraticCurveTo(0.05, -0.15, 0, 0);
    const mandibleGeo = extrudeProfile(mandibleShape, 0.03);

    // B. Chrysalis Shell
    const cocoonLathePoints: [number, number][] = [
      [0.001, 0.9],
      [0.3, 0.7],
      [0.48, 0.3],
      [0.55, -0.1],
      [0.45, -0.5],
      [0.25, -0.8],
      [0.001, -0.95],
    ];
    const cocoonCoreGeo = lathe(cocoonLathePoints, 32);

    // Chrysalis Left & Right Shell Plates (half domes with rim thickness)
    const shellShape = new THREE.Shape();
    shellShape.moveTo(0, 0.88);
    shellShape.quadraticCurveTo(0.52, 0.4, 0.58, -0.1);
    shellShape.quadraticCurveTo(0.48, -0.55, 0.28, -0.78);
    shellShape.quadraticCurveTo(0, -0.92, 0, -0.92);
    shellShape.quadraticCurveTo(0.08, -0.5, 0.08, 0.3);
    shellShape.quadraticCurveTo(0.05, 0.7, 0, 0.88);
    const shellPlateGeo = extrudeProfile(shellShape, 0.08, 0.02);

    // C. Butterfly Geometries
    // Head & Compound Eyes
    const bHeadGeo = new THREE.SphereGeometry(0.15, 20, 20);
    const eyeGeo = placed(new THREE.SphereGeometry(0.07, 16, 16), {
      scale: [1, 1.2, 0.8],
    });

    // Antenna Curve
    const antennaCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.08, 0.25, 0.1),
      new THREE.Vector3(0.2, 0.55, 0.25),
      new THREE.Vector3(0.32, 0.75, 0.35),
    ]);
    const antennaGeo = new THREE.TubeGeometry(antennaCurve, 24, 0.012, 8, false);
    const antennaTipGeo = placed(new THREE.SphereGeometry(0.03, 12, 12), {
      position: [0.32, 0.75, 0.35],
    });

    // Butterfly Thorax & Abdomen
    const bThoraxGeo = lathe([
      [0.001, 0.3],
      [0.18, 0.18],
      [0.22, 0],
      [0.18, -0.2],
      [0.001, -0.3],
    ], 24);

    const bAbdomenGeo = lathe([
      [0.001, 0],
      [0.14, -0.15],
      [0.16, -0.4],
      [0.12, -0.75],
      [0.06, -1.05],
      [0.001, -1.2],
    ], 24);

    // Forewings (Upper Wings)
    const forewingShape = new THREE.Shape();
    forewingShape.moveTo(0, 0);
    forewingShape.lineTo(0.3, 0.6);
    forewingShape.quadraticCurveTo(0.9, 1.5, 1.6, 1.75);
    forewingShape.quadraticCurveTo(2.1, 1.7, 2.1, 1.25);
    forewingShape.quadraticCurveTo(1.9, 0.6, 1.3, 0.1);
    forewingShape.quadraticCurveTo(0.7, -0.25, 0, 0);

    const forewingMembraneGeo = extrudeProfile(forewingShape, 0.015, 0.002);

    // Forewing #FF3131 Accent Veins (intricate 3D tubes along wing)
    const veinCurve1 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0.01),
      new THREE.Vector3(0.6, 0.7, 0.01),
      new THREE.Vector3(1.4, 1.3, 0.01),
      new THREE.Vector3(1.95, 1.55, 0.01),
    ]);
    const veinCurve2 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.5, 0.6, 0.01),
      new THREE.Vector3(1.1, 0.8, 0.01),
      new THREE.Vector3(1.8, 0.9, 0.01),
    ]);
    const veinCurve3 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.8, 0.4, 0.01),
      new THREE.Vector3(1.3, 0.35, 0.01),
      new THREE.Vector3(1.7, 0.3, 0.01),
    ]);
    const vein1Geo = new THREE.TubeGeometry(veinCurve1, 32, 0.02, 6, false);
    const vein2Geo = new THREE.TubeGeometry(veinCurve2, 24, 0.015, 6, false);
    const vein3Geo = new THREE.TubeGeometry(veinCurve3, 24, 0.015, 6, false);

    // Hindwings (Lower Wings)
    const hindwingShape = new THREE.Shape();
    hindwingShape.moveTo(0, 0);
    hindwingShape.quadraticCurveTo(0.7, -0.15, 1.35, -0.45);
    hindwingShape.quadraticCurveTo(1.6, -0.9, 1.3, -1.35);
    hindwingShape.quadraticCurveTo(0.9, -1.6, 0.5, -1.65);
    // Delicate tail extension
    hindwingShape.quadraticCurveTo(0.4, -1.9, 0.35, -2.1);
    hindwingShape.quadraticCurveTo(0.28, -1.8, 0.25, -1.5);
    hindwingShape.quadraticCurveTo(0.05, -0.8, 0, 0);

    const hindwingMembraneGeo = extrudeProfile(hindwingShape, 0.015, 0.002);

    const hVeinCurve1 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0.01),
      new THREE.Vector3(0.6, -0.5, 0.01),
      new THREE.Vector3(1.1, -1.0, 0.01),
    ]);
    const hVeinCurve2 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0.01),
      new THREE.Vector3(0.35, -0.9, 0.01),
      new THREE.Vector3(0.35, -1.8, 0.01),
    ]);
    const hVein1Geo = new THREE.TubeGeometry(hVeinCurve1, 24, 0.016, 6, false);
    const hVein2Geo = new THREE.TubeGeometry(hVeinCurve2, 24, 0.016, 6, false);

    // D. Particles
    const particleCount = 220;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 0.5 + Math.random() * 1.8;
      particlePositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      particlePositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      particlePositions[i * 3 + 2] = r * Math.cos(phi);
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));

    return {
      segmentShellGeo,
      spiracleGeo,
      legGeo,
      prolegGeo,
      headGeo,
      mandibleGeo,
      cocoonCoreGeo,
      shellPlateGeo,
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

  // Compute scroll progress & update animation states on each frame
  useFrame((state, delta) => {
    if (typeof window === "undefined") return;

    const scrollMax = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const targetP = Math.min(1, Math.max(0, window.scrollY / scrollMax));

    // Smooth lerp for liquid-smooth transformations on scroll
    const dt = Math.min(delta, 0.1);
    progressRef.current += (targetP - progressRef.current) * Math.min(1, dt * 5);
    const p = progressRef.current;
    const time = state.clock.getElapsedTime();

    // 1. Overall Model Floating & Slow Yaw
    if (groupRef.current) {
      groupRef.current.rotation.y = time * 0.15 + (p - 0.5) * 0.8;
      groupRef.current.position.y = Math.sin(time * 1.2) * 0.08;
    }

    // --- PHASE 1: CATERPILLAR (0.0 <= p <= 0.45) ---
    if (caterpillarGroupRef.current) {
      if (p < 0.48) {
        caterpillarGroupRef.current.visible = true;
        // Fade & contraction as it transforms into chrysalis
        const caterpillarScale = p < 0.28 ? 1 : Math.max(0.001, 1 - (p - 0.28) / 0.18);
        caterpillarGroupRef.current.scale.setScalar(caterpillarScale);

        // Segment crawl undulation & scroll contraction curve
        caterpillarSegmentsRef.current.forEach((seg, i) => {
          if (!seg) return;
          const crawlWave = Math.sin(time * 3 - i * 0.4) * 0.04 * (1 - p * 2);
          const archOffset = Math.sin((i / 9) * Math.PI) * (0.15 + p * 0.6);
          seg.position.y = archOffset + crawlWave;
          seg.position.z = (i - 4.5) * 0.24 * (1 - p * 0.5);
          seg.rotation.x = (i - 4.5) * -0.05 * (1 + p * 2);
        });
      } else {
        caterpillarGroupRef.current.visible = false;
      }
    }

    // --- PHASE 2: CHRYSALIS / COCOON METAMORPHOSIS (0.25 <= p <= 0.72) ---
    if (chrysalisGroupRef.current) {
      if (p >= 0.22 && p <= 0.75) {
        chrysalisGroupRef.current.visible = true;

        // Chrysalis scale during entry (0.22 - 0.38) and exit (0.62 - 0.75)
        let chrysalisScale = 1;
        if (p < 0.38) {
          chrysalisScale = (p - 0.22) / 0.16;
        } else if (p > 0.62) {
          chrysalisScale = Math.max(0.001, 1 - (p - 0.62) / 0.13);
        }
        chrysalisGroupRef.current.scale.setScalar(chrysalisScale);

        // Shell splitting open (fracturing during 0.52 - 0.68)
        const openProgress = Math.min(1, Math.max(0, (p - 0.52) / 0.14));
        if (chrysalisLeftShellRef.current) {
          chrysalisLeftShellRef.current.rotation.y = -openProgress * 1.3;
          chrysalisLeftShellRef.current.position.x = -openProgress * 0.4;
          chrysalisLeftShellRef.current.position.z = openProgress * 0.3;
        }
        if (chrysalisRightShellRef.current) {
          chrysalisRightShellRef.current.rotation.y = openProgress * 1.3;
          chrysalisRightShellRef.current.position.x = openProgress * 0.4;
          chrysalisRightShellRef.current.position.z = openProgress * 0.3;
        }
      } else {
        chrysalisGroupRef.current.visible = false;
      }
    }

    // --- PHASE 3: BUTTERFLY EVOLUTION (0.55 <= p <= 1.0) ---
    if (butterflyGroupRef.current) {
      if (p >= 0.52) {
        butterflyGroupRef.current.visible = true;

        // Scale & emergence from cocoon (0.52 - 0.70)
        const butterflyScale = Math.min(1, Math.max(0.001, (p - 0.52) / 0.18));
        butterflyGroupRef.current.scale.setScalar(butterflyScale);

        // Wing Unfurl Angle (0.0 at p=0.52, to wide 1.25 rad at p=0.72+)
        const unfurlP = Math.min(1, Math.max(0, (p - 0.54) / 0.18));
        const baseWingAngle = unfurlP * 1.25;

        // Wing Flapping Oscillation
        const flapSpeed = 3.5 + p * 2.5;
        const flapAmp = 0.2 + (1 - unfurlP) * 0.15;
        const flapOffset = Math.sin(time * flapSpeed) * flapAmp;

        const leftAngle = baseWingAngle + flapOffset;
        const rightAngle = -(baseWingAngle + flapOffset);

        if (leftForewingRef.current) leftForewingRef.current.rotation.y = leftAngle;
        if (rightForewingRef.current) rightForewingRef.current.rotation.y = rightAngle;
        if (leftHindwingRef.current) leftHindwingRef.current.rotation.y = leftAngle * 0.85;
        if (rightHindwingRef.current) rightHindwingRef.current.rotation.y = rightAngle * 0.85;

        // Subtle flight tilt & hover
        butterflyGroupRef.current.rotation.x = Math.sin(time * 1.5) * 0.1 + (p - 0.7) * 0.2;
      } else {
        butterflyGroupRef.current.visible = false;
      }
    }

    // --- PARTICLE ENERGY AURA ---
    if (particleGroupRef.current) {
      particleGroupRef.current.rotation.y = time * 0.2;
      // Peak aura during metamorphosis (0.35 <= p <= 0.70)
      const particleIntensity = Math.sin(Math.min(1, Math.max(0, (p - 0.2) / 0.6)) * Math.PI);
      particleGroupRef.current.scale.setScalar(0.8 + particleIntensity * 0.6);
    }
  });

  // Array of 10 segment offsets for building caterpillar
  const segments = useMemo(() => Array.from({ length: 10 }, (_, i) => i), []);

  return (
    <group ref={groupRef} name="caterpillar-butterfly-root">

      {/* ================= 1. CATERPILLAR MODEL ================= */}
      <group ref={caterpillarGroupRef} name="caterpillar-assembly">
        {/* Head */}
        <mesh
          geometry={geos.headGeo}
          material={mats.armor}
          position={[0, 0.15, -1.35]}
          rotation={[0.2, 0, 0]}
        />
        {/* Mandibles */}
        <mesh
          geometry={geos.mandibleGeo}
          material={mats.chrome}
          position={[-0.08, -0.05, -1.65]}
          rotation={[0.3, 0.4, -0.2]}
        />
        <mesh
          geometry={geos.mandibleGeo}
          material={mats.chrome}
          position={[0.08, -0.05, -1.65]}
          rotation={[0.3, -0.4, 0.2]}
          scale={[-1, 1, 1]}
        />
        {/* Head Sensor Eyes (#FF3131 glow) */}
        {[-0.18, 0.18].map((x, idx) => (
          <mesh
            key={`eye-${idx}`}
            geometry={geos.spiracleGeo}
            material={mats.signal}
            position={[x, 0.22, -1.55]}
            scale={0.8}
          />
        ))}

        {/* 10 Abdominal & Thoracic Segments */}
        {segments.map((index) => {
          const isThorax = index <= 2;
          return (
            <group
              key={`seg-${index}`}
              ref={(el) => {
                caterpillarSegmentsRef.current[index] = el;
              }}
              position={[0, 0, (index - 4.5) * 0.24]}
            >
              {/* Segment Main Outer Armor Shell */}
              <mesh geometry={geos.segmentShellGeo} material={mats.armor} />

              {/* Dorsal #FF3131 Accent Strip */}
              <mesh
                geometry={geos.spiracleGeo}
                material={mats.signal}
                position={[0, 0.42, 0]}
                rotation={[Math.PI / 2, 0, 0]}
                scale={[1.2, 0.6, 1]}
              />

              {/* Side Spiracles (#FF3131 Glow) */}
              {[-0.42, 0.42].map((x, side) => (
                <mesh
                  key={`spiracle-${side}`}
                  geometry={geos.spiracleGeo}
                  material={mats.signal}
                  position={[x, 0.05, 0]}
                  rotation={[0, side === 0 ? -Math.PI / 2 : Math.PI / 2, 0]}
                  scale={0.7}
                />
              ))}

              {/* Thoracic Legs (front 3 segments) vs Abdominal Prolegs */}
              {isThorax ? (
                <>
                  <mesh
                    geometry={geos.legGeo}
                    material={mats.chrome}
                    position={[-0.22, -0.15, 0]}
                    rotation={[0.2, 0, 0.4]}
                  />
                  <mesh
                    geometry={geos.legGeo}
                    material={mats.chrome}
                    position={[0.22, -0.15, 0]}
                    rotation={[0.2, 0, -0.4]}
                    scale={[-1, 1, 1]}
                  />
                </>
              ) : (
                <>
                  <mesh
                    geometry={geos.prolegGeo}
                    material={mats.alloy}
                    position={[-0.25, -0.1, 0]}
                  />
                  <mesh
                    geometry={geos.prolegGeo}
                    material={mats.alloy}
                    position={[0.25, -0.1, 0]}
                  />
                </>
              )}
            </group>
          );
        })}
      </group>

      {/* ================= 2. CHRYSALIS (COCOON) MODEL ================= */}
      <group ref={chrysalisGroupRef} name="chrysalis-assembly" visible={false}>
        {/* Core Glowing Cocoon */}
        <mesh geometry={geos.cocoonCoreGeo} material={mats.signal} scale={0.92} />

        {/* Outer Split Shells */}
        <group ref={chrysalisLeftShellRef} position={[-0.05, 0, 0]}>
          <mesh geometry={geos.shellPlateGeo} material={mats.chrysalis} />
        </group>
        <group ref={chrysalisRightShellRef} position={[0.05, 0, 0]} scale={[-1, 1, 1]}>
          <mesh geometry={geos.shellPlateGeo} material={mats.chrysalis} />
        </group>
      </group>

      {/* ================= 3. BUTTERFLY MODEL ================= */}
      <group ref={butterflyGroupRef} name="butterfly-assembly" visible={false}>
        {/* Body Central Trunk */}
        <group name="butterfly-body">
          {/* Head & Compound Eyes */}
          <mesh geometry={geos.bHeadGeo} material={mats.armor} position={[0, 0.38, 0.1]} />
          <mesh geometry={geos.eyeGeo} material={mats.signal} position={[-0.1, 0.42, 0.18]} rotation={[0, -0.3, 0]} />
          <mesh geometry={geos.eyeGeo} material={mats.signal} position={[0.1, 0.42, 0.18]} rotation={[0, 0.3, 0]} />

          {/* Antennae */}
          <mesh geometry={geos.antennaGeo} material={mats.chrome} position={[-0.05, 0.48, 0.15]} rotation={[0.2, -0.3, 0]} />
          <mesh geometry={geos.antennaTipGeo} material={mats.signal} position={[-0.05, 0.48, 0.15]} rotation={[0.2, -0.3, 0]} />
          <mesh geometry={geos.antennaGeo} material={mats.chrome} position={[0.05, 0.48, 0.15]} rotation={[0.2, 0.3, 0]} scale={[-1, 1, 1]} />
          <mesh geometry={geos.antennaTipGeo} material={mats.signal} position={[0.05, 0.48, 0.15]} rotation={[0.2, 0.3, 0]} scale={[-1, 1, 1]} />

          {/* Thorax */}
          <mesh geometry={geos.bThoraxGeo} material={mats.armor} position={[0, 0.1, 0]} />

          {/* Abdomen */}
          <mesh geometry={geos.bAbdomenGeo} material={mats.alloy} position={[0, -0.15, -0.05]} />
        </group>

        {/* WINGS ASSEMBLY */}
        {/* Left Forewing */}
        <group ref={leftForewingRef} position={[-0.08, 0.18, 0.05]}>
          <mesh geometry={geos.forewingMembraneGeo} material={mats.wingMembrane} />
          {/* #FF3131 Vein Accent Tubes */}
          <mesh geometry={geos.vein1Geo} material={mats.signal} />
          <mesh geometry={geos.vein2Geo} material={mats.signal} />
          <mesh geometry={geos.vein3Geo} material={mats.signal} />
        </group>

        {/* Right Forewing */}
        <group ref={rightForewingRef} position={[0.08, 0.18, 0.05]} scale={[-1, 1, 1]}>
          <mesh geometry={geos.forewingMembraneGeo} material={mats.wingMembrane} />
          <mesh geometry={geos.vein1Geo} material={mats.signal} />
          <mesh geometry={geos.vein2Geo} material={mats.signal} />
          <mesh geometry={geos.vein3Geo} material={mats.signal} />
        </group>

        {/* Left Hindwing */}
        <group ref={leftHindwingRef} position={[-0.06, 0.02, 0.02]}>
          <mesh geometry={geos.hindwingMembraneGeo} material={mats.wingMembrane} />
          <mesh geometry={geos.hVein1Geo} material={mats.signal} />
          <mesh geometry={geos.hVein2Geo} material={mats.signal} />
        </group>

        {/* Right Hindwing */}
        <group ref={rightHindwingRef} position={[0.06, 0.02, 0.02]} scale={[-1, 1, 1]}>
          <mesh geometry={geos.hindwingMembraneGeo} material={mats.wingMembrane} />
          <mesh geometry={geos.hVein1Geo} material={mats.signal} />
          <mesh geometry={geos.hVein2Geo} material={mats.signal} />
        </group>
      </group>

      {/* ================= 4. METAMORPHOSIS ENERGY PARTICLES ================= */}
      <points ref={particleGroupRef} geometry={geos.particleGeo}>
        <pointsMaterial
          size={0.035}
          color={new THREE.Color("#FF3131")}
          transparent
          opacity={0.7}
          blending={THREE.AdditiveBlending}
        />
      </points>

    </group>
  );
}
