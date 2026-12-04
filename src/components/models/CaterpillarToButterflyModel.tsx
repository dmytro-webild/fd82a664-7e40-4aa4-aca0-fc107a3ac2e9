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
  const flyInProgressRef = useRef(0);

  // 1. Define materials using Webild codeModel finishes + custom #FF3131 brand accents
  const mats = useParts(() => {
    const base = finishes("#FF3131");
    const armorMat = new THREE.MeshStandardMaterial({
      name: "paint",
      color: new THREE.Color("#16171d"),
      roughness: 0.3,
      metalness: 0.8,
    });
    const accentSignal = new THREE.MeshPhysicalMaterial({
      name: "signal",
      color: new THREE.Color("#FF3131"),
      emissive: new THREE.Color("#FF3131"),
      emissiveIntensity: 2.8,
      roughness: 0.15,
      metalness: 0.85,
      clearcoat: 1,
    });
    const alloyMat = new THREE.MeshStandardMaterial({
      name: "alloy",
      color: new THREE.Color("#2c2d36"),
      roughness: 0.2,
      metalness: 0.9,
    });
    const chromeMat = new THREE.MeshStandardMaterial({
      name: "chrome",
      color: new THREE.Color("#e8ebf5"),
      roughness: 0.08,
      metalness: 0.98,
    });
    // Outer Wing Frame (dark metallic border sculpted like reference image)
    const wingFrameMat = new THREE.MeshStandardMaterial({
      name: "wingFrame",
      color: new THREE.Color("#181a20"),
      roughness: 0.25,
      metalness: 0.85,
    });
    // Semi-translucent inner wing membrane
    const wingMembraneMat = new THREE.MeshPhysicalMaterial({
      name: "wing",
      color: new THREE.Color("#0d0e12"),
      roughness: 0.18,
      metalness: 0.65,
      clearcoat: 1,
      clearcoatRoughness: 0.05,
      transmission: 0.25,
      opacity: 0.85,
      transparent: true,
      side: THREE.DoubleSide,
    });
    const chrysalisMat = new THREE.MeshPhysicalMaterial({
      name: "chrysalis",
      color: new THREE.Color("#14151b"),
      roughness: 0.22,
      metalness: 0.8,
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
      wingFrame: wingFrameMat,
      wingMembrane: wingMembraneMat,
      chrysalis: chrysalisMat,
    };
  }, []);

  // 2. Geometries for Butterfly (detailed after genref-1.png), Chrysalis, Caterpillar & Particles
  const geos = useParts(() => {
    // =========================================================================
    // A. DETAILED BUTTERFLY GEOMETRIES (matching genref-1.png)
    // =========================================================================

    // 1. Forewing Outer Frame with Hollow Cell Cutouts (genref-1 style)
    const forewingOuter = new THREE.Shape();
    forewingOuter.moveTo(0, 0);
    forewingOuter.quadraticCurveTo(0.35, 0.65, 0.75, 1.25);
    forewingOuter.quadraticCurveTo(1.3, 1.7, 1.95, 1.95);
    forewingOuter.quadraticCurveTo(2.35, 1.85, 2.35, 1.35);
    forewingOuter.quadraticCurveTo(2.15, 0.65, 1.45, 0.1);
    forewingOuter.quadraticCurveTo(0.75, -0.2, 0, 0);

    // Cell Cutouts (Holes) in Forewing Outer Frame
    const fwHole1 = new THREE.Path();
    fwHole1.moveTo(0.4, 0.5);
    fwHole1.quadraticCurveTo(0.8, 1.1, 1.7, 1.6);
    fwHole1.quadraticCurveTo(1.9, 1.4, 1.6, 1.1);
    fwHole1.quadraticCurveTo(0.9, 0.7, 0.4, 0.5);

    const fwHole2 = new THREE.Path();
    fwHole2.moveTo(0.5, 0.35);
    fwHole2.quadraticCurveTo(1.1, 0.7, 1.75, 0.8);
    fwHole2.quadraticCurveTo(1.85, 0.6, 1.45, 0.35);
    fwHole2.quadraticCurveTo(0.95, 0.25, 0.5, 0.35);

    const fwHole3 = new THREE.Path();
    fwHole3.moveTo(0.5, 0.18);
    fwHole3.quadraticCurveTo(1.0, 0.25, 1.4, 0.2);
    fwHole3.quadraticCurveTo(1.45, 0.08, 1.1, 0.05);
    fwHole3.quadraticCurveTo(0.7, 0.05, 0.5, 0.18);

    const fwHole4 = new THREE.Path();
    fwHole4.moveTo(1.8, 1.75);
    fwHole4.quadraticCurveTo(2.1, 1.7, 2.1, 1.4);
    fwHole4.quadraticCurveTo(1.95, 1.25, 1.75, 1.45);
    fwHole4.quadraticCurveTo(1.7, 1.6, 1.8, 1.75);

    forewingOuter.holes.push(fwHole1, fwHole2, fwHole3, fwHole4);
    const forewingFrameGeo = extrudeProfile(forewingOuter, 0.04, 0.005);

    // Forewing Inner Solid Membrane (fits behind/inside outer frame)
    const forewingMembraneShape = new THREE.Shape();
    forewingMembraneShape.moveTo(0, 0);
    forewingMembraneShape.quadraticCurveTo(0.35, 0.65, 0.75, 1.25);
    forewingMembraneShape.quadraticCurveTo(1.3, 1.7, 1.95, 1.95);
    forewingMembraneShape.quadraticCurveTo(2.35, 1.85, 2.35, 1.35);
    forewingMembraneShape.quadraticCurveTo(2.15, 0.65, 1.45, 0.1);
    forewingMembraneShape.quadraticCurveTo(0.75, -0.2, 0, 0);
    const forewingMembraneGeo = extrudeProfile(forewingMembraneShape, 0.015, 0.002);

    // Intricate 3D Crimson Emissive Veins along Forewing Main Structural Axes
    const fwVeinCurve1 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0.022),
      new THREE.Vector3(0.7, 1.0, 0.022),
      new THREE.Vector3(1.6, 1.75, 0.022),
      new THREE.Vector3(2.2, 1.7, 0.022),
    ]);
    const fwVeinCurve2 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.5, 0.5, 0.022),
      new THREE.Vector3(1.2, 0.9, 0.022),
      new THREE.Vector3(2.0, 1.0, 0.022),
    ]);
    const fwVeinCurve3 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.6, 0.28, 0.022),
      new THREE.Vector3(1.3, 0.35, 0.022),
      new THREE.Vector3(1.9, 0.45, 0.022),
    ]);
    const fwVein1Geo = new THREE.TubeGeometry(fwVeinCurve1, 32, 0.022, 8, false);
    const fwVein2Geo = new THREE.TubeGeometry(fwVeinCurve2, 24, 0.018, 6, false);
    const fwVein3Geo = new THREE.TubeGeometry(fwVeinCurve3, 24, 0.018, 6, false);

    // 2. Hindwing Outer Frame with Swallowtail Extension & Cell Windows (genref-1 style)
    const hindwingOuter = new THREE.Shape();
    hindwingOuter.moveTo(0, 0);
    hindwingOuter.quadraticCurveTo(0.75, -0.15, 1.45, -0.5);
    hindwingOuter.quadraticCurveTo(1.75, -1.0, 1.4, -1.5);
    hindwingOuter.quadraticCurveTo(1.0, -1.8, 0.65, -1.85);
    // Extended Swallowtail Tail (sculpted tail point as in reference image)
    hindwingOuter.quadraticCurveTo(0.5, -2.15, 0.42, -2.45);
    hindwingOuter.quadraticCurveTo(0.32, -2.5, 0.28, -2.15);
    hindwingOuter.quadraticCurveTo(0.22, -1.7, 0.1, -1.0);
    hindwingOuter.quadraticCurveTo(0.02, -0.4, 0, 0);

    // Hindwing Cell Holes
    const hwHole1 = new THREE.Path();
    hwHole1.moveTo(0.3, -0.3);
    hwHole1.quadraticCurveTo(0.8, -0.6, 1.3, -0.7);
    hwHole1.quadraticCurveTo(1.35, -1.0, 0.9, -1.1);
    hwHole1.quadraticCurveTo(0.4, -0.8, 0.3, -0.3);

    const hwHole2 = new THREE.Path();
    hwHole2.moveTo(0.35, -1.0);
    hwHole2.quadraticCurveTo(0.75, -1.2, 1.1, -1.35);
    hwHole2.quadraticCurveTo(0.8, -1.6, 0.5, -1.6);
    hwHole2.quadraticCurveTo(0.3, -1.4, 0.35, -1.0);

    hindwingOuter.holes.push(hwHole1, hwHole2);
    const hindwingFrameGeo = extrudeProfile(hindwingOuter, 0.04, 0.005);

    const hindwingMembraneShape = new THREE.Shape();
    hindwingMembraneShape.moveTo(0, 0);
    hindwingMembraneShape.quadraticCurveTo(0.75, -0.15, 1.45, -0.5);
    hindwingMembraneShape.quadraticCurveTo(1.75, -1.0, 1.4, -1.5);
    hindwingMembraneShape.quadraticCurveTo(1.0, -1.8, 0.65, -1.85);
    hindwingMembraneShape.quadraticCurveTo(0.5, -2.15, 0.42, -2.45);
    hindwingMembraneShape.quadraticCurveTo(0.32, -2.5, 0.28, -2.15);
    hindwingMembraneShape.quadraticCurveTo(0.22, -1.7, 0.1, -1.0);
    hindwingMembraneShape.quadraticCurveTo(0.02, -0.4, 0, 0);
    const hindwingMembraneGeo = extrudeProfile(hindwingMembraneShape, 0.015, 0.002);

    const hwVeinCurve1 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0.022),
      new THREE.Vector3(0.7, -0.55, 0.022),
      new THREE.Vector3(1.3, -1.15, 0.022),
    ]);
    const hwVeinCurve2 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0.022),
      new THREE.Vector3(0.4, -1.0, 0.022),
      new THREE.Vector3(0.38, -2.2, 0.022),
    ]);
    const hwVein1Geo = new THREE.TubeGeometry(hwVeinCurve1, 24, 0.018, 6, false);
    const hwVein2Geo = new THREE.TubeGeometry(hwVeinCurve2, 28, 0.018, 6, false);

    // 3. Butterfly Head, Compound Eyes & Curving Antennae
    const bHeadGeo = lathe([
      [0, 0.2],
      [0.16, 0.16],
      [0.22, 0],
      [0.15, -0.18],
      [0, -0.22],
    ], 24);

    const eyeGeo = placed(new THREE.SphereGeometry(0.095, 20, 20), {
      scale: [1, 1.25, 0.85],
    });

    const antennaCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.12, 0.3, 0.15),
      new THREE.Vector3(0.28, 0.68, 0.35),
      new THREE.Vector3(0.45, 0.92, 0.48),
    ]);
    const antennaGeo = new THREE.TubeGeometry(antennaCurve, 28, 0.016, 8, false);
    const antennaTipGeo = placed(new THREE.SphereGeometry(0.042, 16, 16), {
      position: [0.45, 0.92, 0.48],
    });

    // Butterfly Thorax & Abdomen Body Trunk
    const bThoraxGeo = lathe([
      [0.001, 0.35],
      [0.24, 0.22],
      [0.28, 0],
      [0.22, -0.25],
      [0.001, -0.38],
    ], 24);

    const bAbdomenGeo = lathe([
      [0.001, 0],
      [0.18, -0.18],
      [0.2, -0.5],
      [0.15, -0.95],
      [0.07, -1.35],
      [0.001, -1.5],
    ], 24);

    // =========================================================================
    // B. CHRYSALIS GEOMETRIES
    // =========================================================================
    const cocoonLathePoints: [number, number][] = [
      [0.001, 1.05],
      [0.35, 0.8],
      [0.56, 0.35],
      [0.62, -0.12],
      [0.52, -0.6],
      [0.28, -0.95],
      [0.001, -1.15],
    ];
    const cocoonCoreGeo = lathe(cocoonLathePoints, 32);

    const shellShape = new THREE.Shape();
    shellShape.moveTo(0, 1.02);
    shellShape.quadraticCurveTo(0.6, 0.45, 0.65, -0.12);
    shellShape.quadraticCurveTo(0.55, -0.65, 0.32, -0.92);
    shellShape.quadraticCurveTo(0, -1.1, 0, -1.1);
    shellShape.quadraticCurveTo(0.1, -0.55, 0.1, 0.35);
    shellShape.quadraticCurveTo(0.06, 0.8, 0, 1.02);
    const shellPlateGeo = extrudeProfile(shellShape, 0.09, 0.02);

    // =========================================================================
    // C. CATERPILLAR GEOMETRIES
    // =========================================================================
    const segShape = new THREE.Shape();
    segShape.moveTo(-0.48, -0.22);
    segShape.quadraticCurveTo(-0.58, 0.12, -0.42, 0.42);
    segShape.quadraticCurveTo(0, 0.56, 0.42, 0.42);
    segShape.quadraticCurveTo(0.58, 0.12, 0.48, -0.22);
    segShape.quadraticCurveTo(0, -0.32, -0.48, -0.22);
    const segmentShellGeo = extrudeProfile(segShape, 0.26, 0.02);

    const spiracleGeo = placed(new THREE.TorusGeometry(0.045, 0.016, 12, 16), {
      rotation: [0, Math.PI / 2, 0],
    });

    const legCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.07, -0.16, 0.05),
      new THREE.Vector3(0.14, -0.3, -0.02),
    ]);
    const legGeo = new THREE.TubeGeometry(legCurve, 16, 0.028, 8, false);

    const prolegPoints: [number, number][] = [
      [0.09, 0],
      [0.095, -0.14],
      [0.11, -0.2],
      [0.1, -0.22],
      [0, -0.22],
    ];
    const prolegGeo = lathe(prolegPoints, 16);

    const headGeo = lathe([
      [0, 0.38],
      [0.3, 0.3],
      [0.46, 0.12],
      [0.48, -0.12],
      [0.38, -0.3],
      [0, -0.35],
    ], 24);

    const mandibleShape = new THREE.Shape();
    mandibleShape.moveTo(0, 0);
    mandibleShape.quadraticCurveTo(0.11, 0.06, 0.16, -0.14);
    mandibleShape.quadraticCurveTo(0.06, -0.17, 0, 0);
    const mandibleGeo = extrudeProfile(mandibleShape, 0.035);

    // D. Particles Aura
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
      forewingFrameGeo,
      forewingMembraneGeo,
      fwVein1Geo,
      fwVein2Geo,
      fwVein3Geo,
      hindwingFrameGeo,
      hindwingMembraneGeo,
      hwVein1Geo,
      hwVein2Geo,
      bHeadGeo,
      eyeGeo,
      antennaGeo,
      antennaTipGeo,
      bThoraxGeo,
      bAbdomenGeo,
      cocoonCoreGeo,
      shellPlateGeo,
      segmentShellGeo,
      spiracleGeo,
      legGeo,
      prolegGeo,
      headGeo,
      mandibleGeo,
      particleGeo,
    };
  }, []);

  // Compute scroll progress & update animation states on each frame
  useFrame((state, delta) => {
    if (typeof window === "undefined") return;

    const scrollMax = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const targetP = Math.min(1, Math.max(0, window.scrollY / scrollMax));

    const dt = Math.min(delta, 0.1);
    progressRef.current += (targetP - progressRef.current) * Math.min(1, dt * 5);
    const p = progressRef.current;
    const time = state.clock.getElapsedTime();

    // Intro fly-in on page load (starts from outside right/top and swoops into place)
    if (flyInProgressRef.current < 1) {
      flyInProgressRef.current = Math.min(1, flyInProgressRef.current + dt * 0.9);
    }
    const flyIn = flyInProgressRef.current;
    // Cubic ease-out for fly-in trajectory
    const flyEase = 1 - Math.pow(1 - flyIn, 3);
    const flyOffsetX = (1 - flyEase) * 3.2;
    const flyOffsetY = (1 - flyEase) * 2.5;
    const flyOffsetZ = (1 - flyEase) * 4.0;

    // 1. Overall Root Group Positioning & Soft Yaw Floating
    if (groupRef.current) {
      groupRef.current.position.x = flyOffsetX;
      groupRef.current.position.y = flyOffsetY + Math.sin(time * 1.3) * 0.09;
      groupRef.current.position.z = flyOffsetZ;
      groupRef.current.rotation.y = time * 0.12 + (p - 0.5) * 0.85;
    }

    // =========================================================================
    // REVERSE METAMORPHOSIS SCROLL INTERACTION:
    // Top of page (p = 0.0): Giant Flapping 3D Butterfly
    // Mid page (p ~ 0.50): Chrysalis / Cocoon
    // Bottom of page (p = 1.0): Caterpillar
    // =========================================================================

    // --- PHASE 1: BUTTERFLY (0.0 <= p <= 0.45) ---
    if (butterflyGroupRef.current) {
      if (p <= 0.48) {
        butterflyGroupRef.current.visible = true;

        // Scale & fold wings as scroll transitions towards Chrysalis (0.22 -> 0.48)
        let butterflyScale = 1;
        if (p > 0.22) {
          butterflyScale = Math.max(0.001, 1 - (p - 0.22) / 0.24);
        }
        butterflyGroupRef.current.scale.setScalar(butterflyScale * flyEase);

        // Wing Unfurl / Fold Angle
        // At top of page (p=0.0): wings wide and flapping.
        // As scroll approaches 0.45: wings fold up inwards towards body
        const foldProgress = Math.min(1, Math.max(0, p / 0.35));
        const baseWingAngle = (1 - foldProgress * 0.75) * 1.3;

        // Wing Flapping Oscillation (faster flutter during fly-in, steady graceful rhythm after)
        const flapSpeed = 4.5 + (1 - flyIn) * 3.5;
        const flapAmp = 0.32 * (1 - foldProgress * 0.6);
        const flapOffset = Math.sin(time * flapSpeed) * flapAmp;

        const leftAngle = baseWingAngle + flapOffset;
        const rightAngle = -(baseWingAngle + flapOffset);

        if (leftForewingRef.current) leftForewingRef.current.rotation.y = leftAngle;
        if (rightForewingRef.current) rightForewingRef.current.rotation.y = rightAngle;
        if (leftHindwingRef.current) leftHindwingRef.current.rotation.y = leftAngle * 0.85;
        if (rightHindwingRef.current) rightHindwingRef.current.rotation.y = rightAngle * 0.85;

        // Flight pitch & roll
        butterflyGroupRef.current.rotation.x = Math.sin(time * 1.6) * 0.08 + (p - 0.2) * 0.2;
        butterflyGroupRef.current.rotation.z = Math.cos(time * 1.2) * 0.05;
      } else {
        butterflyGroupRef.current.visible = false;
      }
    }

    // --- PHASE 2: CHRYSALIS / COCOON METAMORPHOSIS (0.22 <= p <= 0.75) ---
    if (chrysalisGroupRef.current) {
      if (p >= 0.20 && p <= 0.75) {
        chrysalisGroupRef.current.visible = true;

        // Scale during emergence from butterfly (0.20 -> 0.38) and transition to caterpillar (0.58 -> 0.75)
        let chrysalisScale = 1;
        if (p < 0.38) {
          chrysalisScale = (p - 0.20) / 0.18;
        } else if (p > 0.58) {
          chrysalisScale = Math.max(0.001, 1 - (p - 0.58) / 0.17);
        }
        chrysalisGroupRef.current.scale.setScalar(chrysalisScale);

        // Shell open/close animation
        // Between 0.25 and 0.42: shells close around cocoon.
        // Between 0.55 and 0.70: shells split open as caterpillar emerges.
        let openProgress = 0;
        if (p < 0.45) {
          openProgress = Math.max(0, 1 - (p - 0.25) / 0.18);
        } else {
          openProgress = Math.min(1, Math.max(0, (p - 0.55) / 0.15));
        }

        if (chrysalisLeftShellRef.current) {
          chrysalisLeftShellRef.current.rotation.y = -openProgress * 1.35;
          chrysalisLeftShellRef.current.position.x = -openProgress * 0.45;
          chrysalisLeftShellRef.current.position.z = openProgress * 0.32;
        }
        if (chrysalisRightShellRef.current) {
          chrysalisRightShellRef.current.rotation.y = openProgress * 1.35;
          chrysalisRightShellRef.current.position.x = openProgress * 0.45;
          chrysalisRightShellRef.current.position.z = openProgress * 0.32;
        }
      } else {
        chrysalisGroupRef.current.visible = false;
      }
    }

    // --- PHASE 3: CATERPILLAR (0.52 <= p <= 1.0) ---
    if (caterpillarGroupRef.current) {
      if (p >= 0.50) {
        caterpillarGroupRef.current.visible = true;
        // Scale in from Chrysalis (0.50 -> 0.68) to 100% at bottom (0.68 -> 1.0)
        const caterpillarScale = Math.min(1, Math.max(0.001, (p - 0.50) / 0.18));
        caterpillarGroupRef.current.scale.setScalar(caterpillarScale);

        // Crawl wave & arching animation along segments
        caterpillarSegmentsRef.current.forEach((seg, i) => {
          if (!seg) return;
          const crawlWave = Math.sin(time * 3.5 - i * 0.42) * 0.05 * Math.min(1, (p - 0.5) * 2);
          const archOffset = Math.sin((i / 9) * Math.PI) * (0.12 + p * 0.55);
          seg.position.y = archOffset + crawlWave;
          seg.position.z = (i - 4.5) * 0.25;
          seg.rotation.x = (i - 4.5) * -0.045 * (1 + p * 1.5);
        });
      } else {
        caterpillarGroupRef.current.visible = false;
      }
    }

    // --- PARTICLE ENERGY AURA ---
    if (particleGroupRef.current) {
      particleGroupRef.current.rotation.y = time * 0.22;
      // High aura during butterfly initial load & chrysalis transition
      const particleIntensity = 0.6 + Math.sin(time * 2.0) * 0.2 + (1 - p) * 0.4;
      particleGroupRef.current.scale.setScalar(0.85 + particleIntensity * 0.45);
    }
  });

  // Array of 10 segment offsets for building caterpillar
  const segments = useMemo(() => Array.from({ length: 10 }, (_, i) => i), []);

  return (
    <group ref={groupRef} name="butterfly-caterpillar-root">

      {/* ================= 1. DETAILED 3D BUTTERFLY MODEL (HERO / TOP OF PAGE) ================= */}
      <group ref={butterflyGroupRef} name="butterfly-assembly">
        {/* Body Central Trunk */}
        <group name="butterfly-body">
          {/* Head & Compound Eyes */}
          <mesh geometry={geos.bHeadGeo} material={mats.armor} position={[0, 0.42, 0.12]} />
          <mesh geometry={geos.eyeGeo} material={mats.signal} position={[-0.11, 0.46, 0.2]} rotation={[0, -0.32, 0]} />
          <mesh geometry={geos.eyeGeo} material={mats.signal} position={[0.11, 0.46, 0.2]} rotation={[0, 0.32, 0]} />

          {/* Curved Antennae with Glowing #FF3131 Tips */}
          <mesh geometry={geos.antennaGeo} material={mats.chrome} position={[-0.06, 0.52, 0.16]} rotation={[0.22, -0.28, 0]} />
          <mesh geometry={geos.antennaTipGeo} material={mats.signal} position={[-0.06, 0.52, 0.16]} rotation={[0.22, -0.28, 0]} />
          <mesh geometry={geos.antennaGeo} material={mats.chrome} position={[0.06, 0.52, 0.16]} rotation={[0.22, 0.28, 0]} scale={[-1, 1, 1]} />
          <mesh geometry={geos.antennaTipGeo} material={mats.signal} position={[0.06, 0.52, 0.16]} rotation={[0.22, 0.28, 0]} scale={[-1, 1, 1]} />

          {/* Thorax */}
          <mesh geometry={geos.bThoraxGeo} material={mats.armor} position={[0, 0.12, 0]} />

          {/* Abdomen Segments */}
          <mesh geometry={geos.bAbdomenGeo} material={mats.alloy} position={[0, -0.16, -0.06]} />
        </group>

        {/* WINGS ASSEMBLY (Outer Frame + Inner Translucent Membrane + #FF3131 Glowing Veins) */}
        {/* Left Forewing */}
        <group ref={leftForewingRef} position={[-0.09, 0.2, 0.05]}>
          <mesh geometry={geos.forewingFrameGeo} material={mats.wingFrame} />
          <mesh geometry={geos.forewingMembraneGeo} material={mats.wingMembrane} position={[0, 0, 0.012]} />
          {/* #FF3131 Vein Accent Tubes */}
          <mesh geometry={geos.fwVein1Geo} material={mats.signal} />
          <mesh geometry={geos.fwVein2Geo} material={mats.signal} />
          <mesh geometry={geos.fwVein3Geo} material={mats.signal} />
        </group>

        {/* Right Forewing */}
        <group ref={rightForewingRef} position={[0.09, 0.2, 0.05]} scale={[-1, 1, 1]}>
          <mesh geometry={geos.forewingFrameGeo} material={mats.wingFrame} />
          <mesh geometry={geos.forewingMembraneGeo} material={mats.wingMembrane} position={[0, 0, 0.012]} />
          <mesh geometry={geos.fwVein1Geo} material={mats.signal} />
          <mesh geometry={geos.fwVein2Geo} material={mats.signal} />
          <mesh geometry={geos.fwVein3Geo} material={mats.signal} />
        </group>

        {/* Left Hindwing with Swallowtail Extension */}
        <group ref={leftHindwingRef} position={[-0.07, 0.02, 0.02]}>
          <mesh geometry={geos.hindwingFrameGeo} material={mats.wingFrame} />
          <mesh geometry={geos.hindwingMembraneGeo} material={mats.wingMembrane} position={[0, 0, 0.012]} />
          <mesh geometry={geos.hwVein1Geo} material={mats.signal} />
          <mesh geometry={geos.hwVein2Geo} material={mats.signal} />
        </group>

        {/* Right Hindwing with Swallowtail Extension */}
        <group ref={rightHindwingRef} position={[0.07, 0.02, 0.02]} scale={[-1, 1, 1]}>
          <mesh geometry={geos.hindwingFrameGeo} material={mats.wingFrame} />
          <mesh geometry={geos.hindwingMembraneGeo} material={mats.wingMembrane} position={[0, 0, 0.012]} />
          <mesh geometry={geos.hwVein1Geo} material={mats.signal} />
          <mesh geometry={geos.hwVein2Geo} material={mats.signal} />
        </group>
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

      {/* ================= 3. CATERPILLAR MODEL (BOTTOM OF PAGE) ================= */}
      <group ref={caterpillarGroupRef} name="caterpillar-assembly" visible={false}>
        {/* Head */}
        <mesh
          geometry={geos.headGeo}
          material={mats.armor}
          position={[0, 0.16, -1.38]}
          rotation={[0.2, 0, 0]}
        />
        {/* Mandibles */}
        <mesh
          geometry={geos.mandibleGeo}
          material={mats.chrome}
          position={[-0.08, -0.05, -1.68]}
          rotation={[0.3, 0.4, -0.2]}
        />
        <mesh
          geometry={geos.mandibleGeo}
          material={mats.chrome}
          position={[0.08, -0.05, -1.68]}
          rotation={[0.3, -0.4, 0.2]}
          scale={[-1, 1, 1]}
        />
        {/* Head Sensor Eyes (#FF3131 glow) */}
        {[-0.19, 0.19].map((x, idx) => (
          <mesh
            key={`eye-${idx}`}
            geometry={geos.spiracleGeo}
            material={mats.signal}
            position={[x, 0.23, -1.58]}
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
              position={[0, 0, (index - 4.5) * 0.25]}
            >
              {/* Segment Main Outer Armor Shell */}
              <mesh geometry={geos.segmentShellGeo} material={mats.armor} />

              {/* Dorsal #FF3131 Accent Strip */}
              <mesh
                geometry={geos.spiracleGeo}
                material={mats.signal}
                position={[0, 0.44, 0]}
                rotation={[Math.PI / 2, 0, 0]}
                scale={[1.2, 0.6, 1]}
              />

              {/* Side Spiracles (#FF3131 Glow) */}
              {[-0.44, 0.44].map((x, side) => (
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
                    position={[-0.23, -0.15, 0]}
                    rotation={[0.2, 0, 0.4]}
                  />
                  <mesh
                    geometry={geos.legGeo}
                    material={mats.chrome}
                    position={[0.23, -0.15, 0]}
                    rotation={[0.2, 0, -0.4]}
                    scale={[-1, 1, 1]}
                  />
                </>
              ) : (
                <>
                  <mesh
                    geometry={geos.prolegGeo}
                    material={mats.alloy}
                    position={[-0.26, -0.1, 0]}
                  />
                  <mesh
                    geometry={geos.prolegGeo}
                    material={mats.alloy}
                    position={[0.26, -0.1, 0]}
                  />
                </>
              )}
            </group>
          );
        })}
      </group>

      {/* ================= 4. METAMORPHOSIS ENERGY PARTICLES ================= */}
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
