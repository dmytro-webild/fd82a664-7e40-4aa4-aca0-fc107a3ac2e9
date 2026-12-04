import * as THREE from "three";
import { extrudeProfile, lathe, placed, merge, finishes, useParts } from "@/components/kit/codeModel";

export default function WebnexAgencyConsole() {
  const f = useParts(() => {
    const base = finishes("#FF3131");
    // Custom brand materials
    const bodyMat = new THREE.MeshStandardMaterial({
      name: "paint",
      color: new THREE.Color("#121214"),
      roughness: 0.35,
      metalness: 0.65,
    });
    const accentMat = new THREE.MeshPhysicalMaterial({
      name: "signal",
      color: new THREE.Color("#FF3131"),
      emissive: new THREE.Color("#FF3131"),
      emissiveIntensity: 0.85,
      roughness: 0.15,
      metalness: 0.8,
      clearcoat: 1,
    });
    const alloyMat = new THREE.MeshStandardMaterial({
      name: "alloy",
      color: new THREE.Color("#24252a"),
      roughness: 0.25,
      metalness: 0.9,
    });
    const chromeMat = new THREE.MeshStandardMaterial({
      name: "chrome",
      color: new THREE.Color("#e0e0e0"),
      roughness: 0.1,
      metalness: 0.95,
    });
    const screenGlassMat = new THREE.MeshPhysicalMaterial({
      name: "glass",
      color: new THREE.Color("#08080c"),
      roughness: 0.05,
      metalness: 0.9,
      clearcoat: 1,
      clearcoatRoughness: 0.02,
    });

    return {
      ...base,
      paint: bodyMat,
      signal: accentMat,
      alloy: alloyMat,
      chrome: chromeMat,
      glass: screenGlassMat,
    };
  }, []);

  const parts = useParts(() => {
    // 1. Chassis Body (Main Console Deck)
    const bodyShape = new THREE.Shape();
    bodyShape.moveTo(-1.6, -0.4);
    bodyShape.lineTo(-1.6, 0.1);
    bodyShape.quadraticCurveTo(-1.5, 0.35, -1.3, 0.38);
    bodyShape.lineTo(1.3, 0.38);
    bodyShape.quadraticCurveTo(1.5, 0.35, 1.6, 0.1);
    bodyShape.lineTo(1.6, -0.4);
    bodyShape.quadraticCurveTo(1.5, -0.5, 1.3, -0.5);
    bodyShape.lineTo(-1.3, -0.5);
    bodyShape.quadraticCurveTo(-1.5, -0.5, -1.6, -0.4);

    const bodyGeo = extrudeProfile(bodyShape, 2.2, 0.04);

    // Front cutout / indent plate
    const frontPlateGeo = placed(new THREE.BoxGeometry(2.4, 0.22, 0.08), {
      position: [0, -0.2, 1.08],
    });

    // WEBNEX 'W' emblem badge cut
    const wEmblemShape = new THREE.Shape();
    wEmblemShape.moveTo(-0.15, 0.1);
    wEmblemShape.lineTo(-0.08, -0.1);
    wEmblemShape.lineTo(0, 0.02);
    wEmblemShape.lineTo(0.08, -0.1);
    wEmblemShape.lineTo(0.15, 0.1);
    wEmblemShape.lineTo(0.1, 0.1);
    wEmblemShape.lineTo(0.05, -0.04);
    wEmblemShape.lineTo(0, 0.05);
    wEmblemShape.lineTo(-0.05, -0.04);
    wEmblemShape.lineTo(-0.1, 0.1);
    const emblemGeo = placed(extrudeProfile(wEmblemShape, 0.02), {
      position: [0, -0.2, 1.12],
    });

    // 2. Screen Frame & Display Panel
    const screenFrameGeo = placed(new THREE.BoxGeometry(1.2, 0.75, 0.08), {
      position: [-0.1, 0.62, 0.1],
      rotation: [-0.42, 0, 0],
    });
    const screenDisplayGeo = placed(new THREE.BoxGeometry(1.1, 0.65, 0.04), {
      position: [-0.1, 0.63, 0.14],
      rotation: [-0.42, 0, 0],
    });
    // Screen accent frame border
    const screenGlowBorderGeo = placed(new THREE.BoxGeometry(1.16, 0.71, 0.02), {
      position: [-0.1, 0.63, 0.11],
      rotation: [-0.42, 0, 0],
    });

    // 3. Fluid Digital Organic Tubes / Sweeping Ribbons (Inspired by reference image)
    const curve1 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.3, 0.1, 0.8),
      new THREE.Vector3(-1.1, 0.55, 0.5),
      new THREE.Vector3(-0.9, 0.75, -0.1),
      new THREE.Vector3(-0.6, 0.5, -0.6),
      new THREE.Vector3(0.3, 0.7, -0.5),
      new THREE.Vector3(0.8, 0.95, -0.1),
      new THREE.Vector3(1.0, 0.6, 0.3),
      new THREE.Vector3(1.1, 0.1, 0.7),
    ]);
    const ribbonGeo1 = new THREE.TubeGeometry(curve1, 64, 0.07, 12, false);

    const curve2 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.25, 0.05, 0.7),
      new THREE.Vector3(-1.05, 0.45, 0.45),
      new THREE.Vector3(-0.85, 0.68, -0.15),
      new THREE.Vector3(-0.55, 0.42, -0.65),
      new THREE.Vector3(0.35, 0.62, -0.55),
      new THREE.Vector3(0.85, 0.88, -0.15),
      new THREE.Vector3(1.05, 0.52, 0.25),
    ]);
    const ribbonGeo2 = new THREE.TubeGeometry(curve2, 64, 0.04, 10, false);

    // Cable harness clamps / rings
    const ring1 = placed(new THREE.TorusGeometry(0.14, 0.03, 16, 24), {
      position: [-1.1, 0.55, 0.5],
      rotation: [0.8, 0.4, 0],
    });
    const ring2 = placed(new THREE.TorusGeometry(0.14, 0.03, 16, 24), {
      position: [0.8, 0.95, -0.1],
      rotation: [-0.5, 0.6, 0],
    });

    // 4. Rotary Dial Switch (Left Deck - ON/OFF Switch as in reference image)
    const dialHousing = lathe([
      [0.22, 0],
      [0.22, 0.08],
      [0.18, 0.14],
      [0.18, 0.22],
      [0, 0.22],
    ]);
    const dialHousingGeo = placed(dialHousing, {
      position: [-1.1, 0.38, 0.75],
    });

    const switchToggleCap = placed(new THREE.BoxGeometry(0.16, 0.08, 0.06), {
      position: [-1.1, 0.63, 0.75],
      rotation: [0, 0.4, 0],
    });

    // Outer Dial Ring marking plate
    const dialRingGeo = placed(new THREE.CylinderGeometry(0.28, 0.28, 0.02, 32), {
      position: [-1.1, 0.39, 0.75],
    });

    // 5. Synth Deck Keyboard & Sliders (Right & Front Deck)
    const keyGeos: THREE.BufferGeometry[] = [];
    // Key rows
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 6; col++) {
        const k = new THREE.BoxGeometry(0.09, 0.04, 0.09);
        keyGeos.push(
          placed(k, {
            position: [0.2 + col * 0.12, 0.41, 0.3 + row * 0.14],
          })
        );
      }
    }
    const keyboardMergedGeo = merge(keyGeos);

    // Slider tracks & knobs
    const sliderGeos: THREE.BufferGeometry[] = [];
    for (let s = 0; s < 3; s++) {
      const track = new THREE.BoxGeometry(0.03, 0.02, 0.3);
      sliderGeos.push(
        placed(track, {
          position: [1.05 + s * 0.12, 0.4, 0.35],
        })
      );
      const knob = new THREE.BoxGeometry(0.06, 0.05, 0.05);
      sliderGeos.push(
        placed(knob, {
          position: [1.05 + s * 0.12, 0.43, 0.28 + s * 0.06],
        })
      );
    }
    const slidersMergedGeo = merge(sliderGeos);

    return {
      bodyGeo,
      frontPlateGeo,
      emblemGeo,
      screenFrameGeo,
      screenDisplayGeo,
      screenGlowBorderGeo,
      ribbonGeo1,
      ribbonGeo2,
      ring1,
      ring2,
      dialHousingGeo,
      switchToggleCap,
      dialRingGeo,
      keyboardMergedGeo,
      slidersMergedGeo,
    };
  }, []);

  return (
    <group scale={0.95}>
      {/* Group: Main Chassis */}
      <group name="part-body">
        <mesh geometry={parts.bodyGeo} material={f.paint} />
        <mesh geometry={parts.frontPlateGeo} material={f.alloy} />
        <mesh geometry={parts.emblemGeo} material={f.signal} />
      </group>

      {/* Group: Tilted Digital Display */}
      <group name="part-screen">
        <mesh geometry={parts.screenFrameGeo} material={f.paint} />
        <mesh geometry={parts.screenGlowBorderGeo} material={f.signal} />
        <mesh geometry={parts.screenDisplayGeo} material={f.glass} />
      </group>

      {/* Group: Fluid Digital Ribbons */}
      <group name="part-ribbon">
        <mesh geometry={parts.ribbonGeo1} material={f.signal} />
        <mesh geometry={parts.ribbonGeo2} material={f.chrome} />
        <mesh geometry={parts.ring1} material={f.alloy} />
        <mesh geometry={parts.ring2} material={f.alloy} />
      </group>

      {/* Group: Deck Controls & Dial Switch */}
      <group name="part-controls">
        <mesh geometry={parts.dialRingGeo} material={f.alloy} />
        <mesh geometry={parts.dialHousingGeo} material={f.paint} />
        <mesh geometry={parts.switchToggleCap} material={f.signal} />
        <mesh geometry={parts.keyboardMergedGeo} material={f.plastic} />
        <mesh geometry={parts.slidersMergedGeo} material={f.chrome} />
      </group>
    </group>
  );
}
