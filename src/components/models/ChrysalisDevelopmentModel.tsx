import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { extrudeProfile, lathe, finishes, useParts } from "@/components/kit/codeModel";

export default function ChrysalisDevelopmentModel() {
  const groupRef = useRef<THREE.Group>(null);
  const chrysalisBodyRef = useRef<THREE.Group>(null);
  const leftShellRef = useRef<THREE.Group>(null);
  const rightShellRef = useRef<THREE.Group>(null);
  const wingCoreRef = useRef<THREE.Group>(null);
  const seamLightRef = useRef<THREE.Mesh>(null);
  const particleGroupRef = useRef<THREE.Points>(null);

  const progressRef = useRef(0);

  // 1. Materials matching reference image & Webild standards with #FF3131 accent
  const mats = useParts(() => {
    const base = finishes("#FF3131");
    // Outer chrysalis shell: sleek metallic dark armor matching reference
    const chrysalisShellMat = new THREE.MeshPhysicalMaterial({
      name: "chrysalis",
      color: new THREE.Color("#1c1d24"),
      roughness: 0.3,
      metalness: 0.7,
      clearcoat: 0.8,
      clearcoatRoughness: 0.2,
      side: THREE.DoubleSide,
    });
    // Glowing #FF3131 accent seam where wings burst out
    const redSeamMat = new THREE.MeshPhysicalMaterial({
      name: "signal",
      color: new THREE.Color("#FF3131"),
      emissive: new THREE.Color("#FF3131"),
      emissiveIntensity: 3.2,
      roughness: 0.1,
      metalness: 0.9,
      clearcoat: 1,
    });
    // Gold metallic studs along upper collar
    const goldStudMat = new THREE.MeshStandardMaterial({
      name: "chrome",
      color: new THREE.Color("#d4af37"),
      roughness: 0.15,
      metalness: 0.95,
    });
    // Wooden branch support at top
    const branchMat = new THREE.MeshStandardMaterial({
      name: "trim",
      color: new THREE.Color("#3a3532"),
      roughness: 0.8,
      metalness: 0.1,
    });
    // Internal developing wing core
    const wingCoreMat = new THREE.MeshPhysicalMaterial({
      name: "wing",
      color: new THREE.Color("#111218"),
      roughness: 0.2,
      metalness: 0.6,
      clearcoat: 1,
      side: THREE.DoubleSide,
    });

    return {
      ...base,
      chrysalisShell: chrysalisShellMat,
      redSeam: redSeamMat,
      goldStud: goldStudMat,
      branch: branchMat,
      wingCore: wingCoreMat,
    };
  }, []);

  // 2. Geometries inspired by genref-1.png reference image
  const geos = useParts(() => {
    // A. Top Wooden Branch Anchor
    const branchCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.2, 1.45, 0),
      new THREE.Vector3(-0.4, 1.4, 0.05),
      new THREE.Vector3(0, 1.38, 0),
      new THREE.Vector3(0.5, 1.42, -0.05),
      new THREE.Vector3(1.1, 1.48, 0.02),
    ]);
    const branchGeo = new THREE.TubeGeometry(branchCurve, 32, 0.08, 12, false);

    // Branch Small Side Sprout
    const subBranchCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.5, 1.42, -0.05),
      new THREE.Vector3(0.8, 1.62, 0.15),
    ]);
    const subBranchGeo = new THREE.TubeGeometry(subBranchCurve, 16, 0.04, 8, false);

    // Silk Stem (Connecting branch to chrysalis top)
    const pedicelPoints: [number, number][] = [
      [0.02, 1.38],
      [0.035, 1.2],
      [0.08, 1.05],
      [0.15, 0.95],
    ];
    const pedicelGeo = lathe(pedicelPoints, 20);

    // B. Chrysalis Core Lathe Silhouette (reference shape)
    const cocoonLathePoints: [number, number][] = [
      [0.001, 0.95],
      [0.22, 0.88],
      [0.45, 0.55],
      [0.56, 0.1],
      [0.58, -0.25],
      [0.44, -0.65],
      [0.22, -0.92],
      [0.001, -1.05],
    ];
    const cocoonBodyGeo = lathe(cocoonLathePoints, 36);

    // C. Left & Right Chrysalis Shell Plates (Hinged split shells)
    const shellShape = new THREE.Shape();
    shellShape.moveTo(0, 0.92);
    shellShape.quadraticCurveTo(0.54, 0.5, 0.59, -0.2);
    shellShape.quadraticCurveTo(0.46, -0.68, 0.24, -0.94);
    shellShape.quadraticCurveTo(0, -1.04, 0, -1.04);
    shellShape.quadraticCurveTo(0.12, -0.5, 0.12, 0.3);
    shellShape.quadraticCurveTo(0.06, 0.72, 0, 0.92);
    const shellPlateGeo = extrudeProfile(shellShape, 0.09, 0.02);

    // D. Etched Wing Contour Outline (Front plate detail from reference)
    const wingEtchShape = new THREE.Shape();
    wingEtchShape.moveTo(0.05, 0.45);
    wingEtchShape.quadraticCurveTo(0.42, 0.25, 0.48, -0.2);
    wingEtchShape.quadraticCurveTo(0.36, -0.65, 0.15, -0.85);
    wingEtchShape.quadraticCurveTo(0.02, -0.5, 0.05, 0.45);
    const wingEtchGeo = extrudeProfile(wingEtchShape, 0.02, 0.005);

    // E. Glowing #FF3131 Seam Tube (Curved highlighted gap from reference)
    const seamCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.18, 0.35, 0.46),
      new THREE.Vector3(0.36, 0.05, 0.44),
      new THREE.Vector3(0.42, -0.3, 0.35),
      new THREE.Vector3(0.28, -0.65, 0.25),
    ]);
    const seamTubeGeo = new THREE.TubeGeometry(seamCurve, 32, 0.025, 10, false);

    // F. Gold Metallic Stud (Small sphere placed around top collar)
    const studGeo = new THREE.SphereGeometry(0.035, 12, 12);

    // G. Development Energy Particles
    const particleCount = 200;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 0.5 + Math.random() * 1.7;
      particlePositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      particlePositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      particlePositions[i * 3 + 2] = r * Math.cos(phi);
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));

    return {
      branchGeo,
      subBranchGeo,
      pedicelGeo,
      cocoonBodyGeo,
      shellPlateGeo,
      wingEtchGeo,
      seamTubeGeo,
      studGeo,
      particleGeo,
    };
  }, []);

  // Frame update for scroll-synced Chrysalis developmental progress
  useFrame((state, delta) => {
    if (typeof window === "undefined") return;

    const scrollMax = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const targetP = Math.min(1, Math.max(0, window.scrollY / scrollMax));

    const dt = Math.min(delta, 0.1);
    progressRef.current += (targetP - progressRef.current) * Math.min(1, dt * 5);
    const p = progressRef.current;
    const time = state.clock.getElapsedTime();

    // Subtle overall stage rotation & sway
    if (groupRef.current) {
      groupRef.current.rotation.y = time * 0.15 + (p - 0.5) * 1.0;
    }

    // Pendulum sway of chrysalis suspended from branch
    if (chrysalisBodyRef.current) {
      const swayAngle = Math.sin(time * 1.5) * 0.04 + (p - 0.5) * 0.15;
      chrysalisBodyRef.current.rotation.z = swayAngle;
      chrysalisBodyRef.current.rotation.x = Math.cos(time * 1.2) * 0.03;
    }

    // Seam light pulsing intensity increases with scroll (metamorphosis progress)
    if (seamLightRef.current) {
      const pulse = 1.8 + Math.sin(time * 4) * 0.6 + p * 2.5;
      (seamLightRef.current.material as THREE.MeshPhysicalMaterial).emissiveIntensity = pulse;
    }

    // Shell fracture / unlatching open as scroll progress p > 0.45
    const splitProgress = Math.min(1, Math.max(0, (p - 0.42) / 0.45));
    if (leftShellRef.current) {
      leftShellRef.current.rotation.y = -splitProgress * 1.2;
      leftShellRef.current.position.x = -splitProgress * 0.35;
      leftShellRef.current.position.z = splitProgress * 0.25;
    }
    if (rightShellRef.current) {
      rightShellRef.current.rotation.y = splitProgress * 1.2;
      rightShellRef.current.position.x = splitProgress * 0.35;
      rightShellRef.current.position.z = splitProgress * 0.25;
    }

    // Wing core glow internal expansion
    if (wingCoreRef.current) {
      const coreScale = 0.95 + splitProgress * 0.15;
      wingCoreRef.current.scale.setScalar(coreScale);
    }

    // Particle swirl
    if (particleGroupRef.current) {
      particleGroupRef.current.rotation.y = time * 0.25;
      particleGroupRef.current.scale.setScalar(0.8 + p * 0.6);
    }
  });

  // Array of 12 gold stud angles around top collar
  const studAngles = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => (i / 12) * Math.PI * 2);
  }, []);

  return (
    <group ref={groupRef} name="chrysalis-development-root">
      {/* 1. Branch Anchor at Top */}
      <mesh geometry={geos.branchGeo} material={mats.branch} />
      <mesh geometry={geos.subBranchGeo} material={mats.branch} />

      {/* 2. Suspended Chrysalis Assembly */}
      <group ref={chrysalisBodyRef} name="chrysalis-body-assembly">
        {/* Silk Pedicel Connection */}
        <mesh geometry={geos.pedicelGeo} material={mats.branch} />

        {/* Developing Internal Wing Core */}
        <group ref={wingCoreRef} name="internal-wing-core">
          <mesh geometry={geos.cocoonBodyGeo} material={mats.redSeam} scale={0.92} />
        </group>

        {/* Front Wing Etch Contour (Reference details) */}
        <mesh geometry={geos.wingEtchGeo} material={mats.goldStud} position={[0, 0, 0.48]} />

        {/* Glowing #FF3131 Seam Tube (Key feature from genref-1.png) */}
        <mesh ref={seamLightRef} geometry={geos.seamTubeGeo} material={mats.redSeam} />

        {/* Row of Gold Metallic Studs around Upper Collar */}
        {studAngles.map((angle, idx) => {
          const r = 0.52;
          const x = Math.cos(angle) * r;
          const z = Math.sin(angle) * r;
          return (
            <mesh
              key={`stud-${idx}`}
              geometry={geos.studGeo}
              material={mats.goldStud}
              position={[x, 0.48, z]}
            />
          );
        })}

        {/* Outer Split Armor Shells */}
        <group ref={leftShellRef} position={[-0.04, 0, 0]}>
          <mesh geometry={geos.shellPlateGeo} material={mats.chrysalisShell} />
        </group>

        <group ref={rightShellRef} position={[0.04, 0, 0]} scale={[-1, 1, 1]}>
          <mesh geometry={geos.shellPlateGeo} material={mats.chrysalisShell} />
        </group>
      </group>

      {/* 3. Metamorphosis Energy Particles */}
      <points ref={particleGroupRef} geometry={geos.particleGeo}>
        <pointsMaterial
          size={0.036}
          color={new THREE.Color("#FF3131")}
          transparent
          opacity={0.8}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}
