import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { extrudeProfile, lathe, placed, finishes, useParts } from "@/components/kit/codeModel";

export default function CaterpillarGrowthModel() {
  const groupRef = useRef<THREE.Group>(null);
  const caterpillarGroupRef = useRef<THREE.Group>(null);
  const caterpillarSegmentsRef = useRef<(THREE.Group | null)[]>([]);
  const silkSpiralGroupRef = useRef<THREE.Group>(null);
  const pupaPodRef = useRef<THREE.Group>(null);
  const particleGroupRef = useRef<THREE.Points>(null);

  const progressRef = useRef(0);

  // 1. Materials with Webild codeModel finishes + #FF3131 brand accents
  const mats = useParts(() => {
    const base = finishes("#FF3131");
    const armorMat = new THREE.MeshStandardMaterial({
      name: "paint",
      color: new THREE.Color("#1a1b22"),
      roughness: 0.3,
      metalness: 0.75,
    });
    const accentSignal = new THREE.MeshPhysicalMaterial({
      name: "signal",
      color: new THREE.Color("#FF3131"),
      emissive: new THREE.Color("#FF3131"),
      emissiveIntensity: 2.5,
      roughness: 0.15,
      metalness: 0.8,
      clearcoat: 1,
    });
    const alloyMat = new THREE.MeshStandardMaterial({
      name: "alloy",
      color: new THREE.Color("#2d2e38"),
      roughness: 0.25,
      metalness: 0.9,
    });
    const chromeMat = new THREE.MeshStandardMaterial({
      name: "chrome",
      color: new THREE.Color("#e2e4ed"),
      roughness: 0.1,
      metalness: 0.95,
    });
    const silkMat = new THREE.MeshPhysicalMaterial({
      name: "silk",
      color: new THREE.Color("#ffffff"),
      emissive: new THREE.Color("#FF3131"),
      emissiveIntensity: 0.6,
      roughness: 0.1,
      transmission: 0.7,
      transparent: true,
      opacity: 0.85,
    });

    return {
      ...base,
      armor: armorMat,
      signal: accentSignal,
      alloy: alloyMat,
      chrome: chromeMat,
      silk: silkMat,
    };
  }, []);

  // 2. Geometries for Caterpillar & Growth Filaments
  const geos = useParts(() => {
    // Segment Shell
    const segShape = new THREE.Shape();
    segShape.moveTo(-0.48, -0.22);
    segShape.quadraticCurveTo(-0.58, 0.12, -0.42, 0.4);
    segShape.quadraticCurveTo(0, 0.55, 0.42, 0.4);
    segShape.quadraticCurveTo(0.58, 0.12, 0.48, -0.22);
    segShape.quadraticCurveTo(0, -0.32, -0.48, -0.22);

    const segmentShellGeo = extrudeProfile(segShape, 0.26, 0.025);

    // Spiracle (Side glowing rings)
    const spiracleGeo = placed(new THREE.TorusGeometry(0.045, 0.016, 12, 16), {
      rotation: [0, Math.PI / 2, 0],
    });

    // Thoracic Leg Claw
    const legCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.07, -0.16, 0.05),
      new THREE.Vector3(0.14, -0.3, -0.02),
    ]);
    const legGeo = new THREE.TubeGeometry(legCurve, 16, 0.028, 8, false);

    // Abdominal Proleg
    const prolegGeo = lathe([
      [0.09, 0],
      [0.095, -0.13],
      [0.11, -0.2],
      [0.1, -0.22],
      [0, -0.22],
    ], 16);

    // Caterpillar Head & Mandibles
    const headGeo = lathe([
      [0, 0.38],
      [0.3, 0.3],
      [0.45, 0.1],
      [0.48, -0.1],
      [0.38, -0.3],
      [0, -0.35],
    ], 24);

    const mandibleShape = new THREE.Shape();
    mandibleShape.moveTo(0, 0);
    mandibleShape.quadraticCurveTo(0.12, 0.06, 0.18, -0.14);
    mandibleShape.quadraticCurveTo(0.06, -0.18, 0, 0);
    const mandibleGeo = extrudeProfile(mandibleShape, 0.035);

    // Silk Thread Spiral Ring
    const silkCurve = new THREE.CatmullRomCurve3(
      Array.from({ length: 30 }, (_, i) => {
        const t = (i / 30) * Math.PI * 6;
        const radius = 0.5 + (i / 30) * 0.2;
        const height = (i / 30) * 2.2 - 1.1;
        return new THREE.Vector3(Math.cos(t) * radius, height, Math.sin(t) * radius);
      })
    );
    const silkSpiralGeo = new THREE.TubeGeometry(silkCurve, 100, 0.018, 8, false);

    // Early Pupa Pod Shell
    const podPoints: [number, number][] = [
      [0.001, 0.85],
      [0.32, 0.65],
      [0.52, 0.25],
      [0.58, -0.15],
      [0.48, -0.55],
      [0.26, -0.85],
      [0.001, -1.0],
    ];
    const podGeo = lathe(podPoints, 32);

    // Growth Energy Particles
    const particleCount = 180;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 0.6 + Math.random() * 1.6;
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
      silkSpiralGeo,
      podGeo,
      particleGeo,
    };
  }, []);

  // Frame update for scroll-synced growth journey
  useFrame((state, delta) => {
    if (typeof window === "undefined") return;

    const scrollMax = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const targetP = Math.min(1, Math.max(0, window.scrollY / scrollMax));

    const dt = Math.min(delta, 0.1);
    progressRef.current += (targetP - progressRef.current) * Math.min(1, dt * 5);
    const p = progressRef.current;
    const time = state.clock.getElapsedTime();

    if (groupRef.current) {
      groupRef.current.rotation.y = time * 0.18 + (p - 0.5) * 1.2;
      groupRef.current.position.y = Math.sin(time * 1.4) * 0.07;
    }

    // 1. Caterpillar Body Motion & Arching Growth
    if (caterpillarGroupRef.current) {
      // Crawl wave speed increases slightly with scroll
      const crawlSpeed = 2.5 + p * 2.0;

      caterpillarSegmentsRef.current.forEach((seg, i) => {
        if (!seg) return;
        // Undulating crawl wave along spine
        const crawlWave = Math.sin(time * crawlSpeed - i * 0.45) * (0.05 * (1 - p * 0.5));
        // Arching pose as caterpillar contracts into pupation position at bottom of page
        const archHeight = Math.sin((i / 9) * Math.PI) * (0.12 + p * 0.8);
        const zCompression = (i - 4.5) * 0.25 * (1 - p * 0.45);

        seg.position.y = archHeight + crawlWave;
        seg.position.z = zCompression;
        seg.rotation.x = (i - 4.5) * -0.06 * (1 + p * 2.2);
      });
    }

    // 2. Silk Filaments Spinning (Appears gradually as scroll progress increases past 0.3)
    if (silkSpiralGroupRef.current) {
      if (p > 0.25) {
        silkSpiralGroupRef.current.visible = true;
        const silkScale = Math.min(1, (p - 0.25) / 0.4);
        silkSpiralGroupRef.current.scale.setScalar(silkScale);
        silkSpiralGroupRef.current.rotation.y = -time * 0.6;
      } else {
        silkSpiralGroupRef.current.visible = false;
      }
    }

    // 3. Early Pupa Pod Encasement (Glows at bottom of page p > 0.65)
    if (pupaPodRef.current) {
      if (p > 0.6) {
        pupaPodRef.current.visible = true;
        const podScale = Math.min(1, (p - 0.6) / 0.35);
        pupaPodRef.current.scale.setScalar(podScale * 1.05);
        pupaPodRef.current.rotation.y = time * 0.3;
      } else {
        pupaPodRef.current.visible = false;
      }
    }

    // 4. Energy Particles
    if (particleGroupRef.current) {
      particleGroupRef.current.rotation.y = time * 0.25;
      const intensity = 0.6 + Math.sin(p * Math.PI) * 0.5;
      particleGroupRef.current.scale.setScalar(intensity);
    }
  });

  const segments = useMemo(() => Array.from({ length: 10 }, (_, i) => i), []);

  return (
    <group ref={groupRef} name="caterpillar-growth-root">
      {/* Caterpillar Body */}
      <group ref={caterpillarGroupRef} name="caterpillar-growth-assembly">
        {/* Head */}
        <mesh
          geometry={geos.headGeo}
          material={mats.armor}
          position={[0, 0.16, -1.4]}
          rotation={[0.22, 0, 0]}
        />
        {/* Mandibles */}
        <mesh
          geometry={geos.mandibleGeo}
          material={mats.chrome}
          position={[-0.09, -0.06, -1.7]}
          rotation={[0.3, 0.4, -0.2]}
        />
        <mesh
          geometry={geos.mandibleGeo}
          material={mats.chrome}
          position={[0.09, -0.06, -1.7]}
          rotation={[0.3, -0.4, 0.2]}
          scale={[-1, 1, 1]}
        />
        {/* Head Sensor Eyes (#FF3131 glow) */}
        {[-0.19, 0.19].map((x, idx) => (
          <mesh
            key={`eye-${idx}`}
            geometry={geos.spiracleGeo}
            material={mats.signal}
            position={[x, 0.24, -1.6]}
            scale={0.85}
          />
        ))}

        {/* 10 Abdominal & Thoracic Segments */}
        {segments.map((index) => {
          const isThorax = index <= 2;
          return (
            <group
              key={`growth-seg-${index}`}
              ref={(el) => {
                caterpillarSegmentsRef.current[index] = el;
              }}
              position={[0, 0, (index - 4.5) * 0.25]}
            >
              {/* Outer Segment Shell */}
              <mesh geometry={geos.segmentShellGeo} material={mats.armor} />

              {/* Dorsal #FF3131 Accent Strip */}
              <mesh
                geometry={geos.spiracleGeo}
                material={mats.signal}
                position={[0, 0.44, 0]}
                rotation={[Math.PI / 2, 0, 0]}
                scale={[1.25, 0.65, 1]}
              />

              {/* Side Spiracles (#FF3131 Glow) */}
              {[-0.44, 0.44].map((x, side) => (
                <mesh
                  key={`spiracle-${side}`}
                  geometry={geos.spiracleGeo}
                  material={mats.signal}
                  position={[x, 0.06, 0]}
                  rotation={[0, side === 0 ? -Math.PI / 2 : Math.PI / 2, 0]}
                  scale={0.75}
                />
              ))}

              {/* Legs */}
              {isThorax ? (
                <>
                  <mesh
                    geometry={geos.legGeo}
                    material={mats.chrome}
                    position={[-0.24, -0.16, 0]}
                    rotation={[0.2, 0, 0.45]}
                  />
                  <mesh
                    geometry={geos.legGeo}
                    material={mats.chrome}
                    position={[0.24, -0.16, 0]}
                    rotation={[0.2, 0, -0.45]}
                    scale={[-1, 1, 1]}
                  />
                </>
              ) : (
                <>
                  <mesh
                    geometry={geos.prolegGeo}
                    material={mats.alloy}
                    position={[-0.26, -0.11, 0]}
                  />
                  <mesh
                    geometry={geos.prolegGeo}
                    material={mats.alloy}
                    position={[0.26, -0.11, 0]}
                  />
                </>
              )}
            </group>
          );
        })}
      </group>

      {/* Silk Spinning Filaments (Pupa Preparation) */}
      <group ref={silkSpiralGroupRef} visible={false}>
        <mesh geometry={geos.silkSpiralGeo} material={mats.silk} />
      </group>

      {/* Early Pupa Crystalline Pod */}
      <group ref={pupaPodRef} visible={false}>
        <mesh geometry={geos.podGeo} material={mats.signal} />
      </group>

      {/* Growth Energy Aura */}
      <points ref={particleGroupRef} geometry={geos.particleGeo}>
        <pointsMaterial
          size={0.038}
          color={new THREE.Color("#FF3131")}
          transparent
          opacity={0.75}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}
