"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Boxes, Code2, Move3d, RotateCcw } from "lucide-react";

type StageMode = "roblox" | "web";

function createFaceTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  // Warm fair Roblox skin tone
  ctx.fillStyle = "#ECD3BD";
  ctx.fillRect(0, 0, 512, 512);

  // Subtle soft cheek blush
  const leftBlush = ctx.createRadialGradient(168, 290, 6, 168, 290, 44);
  leftBlush.addColorStop(0, "rgba(229, 145, 138, 0.24)");
  leftBlush.addColorStop(1, "rgba(229, 145, 138, 0)");
  ctx.fillStyle = leftBlush;
  ctx.fillRect(110, 240, 120, 100);

  const rightBlush = ctx.createRadialGradient(344, 290, 6, 344, 290, 44);
  rightBlush.addColorStop(0, "rgba(229, 145, 138, 0.24)");
  rightBlush.addColorStop(1, "rgba(229, 145, 138, 0)");
  ctx.fillStyle = rightBlush;
  ctx.fillRect(280, 240, 120, 100);

  // Subtle eyebrows
  ctx.strokeStyle = "#5A4F48";
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(156, 200);
  ctx.lineTo(206, 198);
  ctx.moveTo(306, 198);
  ctx.lineTo(356, 200);
  ctx.stroke();

  // Closed chill horizontal eyes (-- --) like the avatar
  ctx.fillStyle = "#18181B";
  ctx.beginPath();
  ctx.roundRect(148, 248, 66, 14, 7);
  ctx.roundRect(298, 248, 66, 14, 7);
  ctx.fill();

  // Cute playful smile + sticking-out pink tongue
  ctx.strokeStyle = "#18181B";
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(226, 336);
  ctx.quadraticCurveTo(256, 348, 286, 336);
  ctx.stroke();

  // Pink tongue shape
  ctx.fillStyle = "#DF5F72";
  ctx.strokeStyle = "#1A1A1D";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(234, 340);
  ctx.quadraticCurveTo(232, 394, 256, 396);
  ctx.quadraticCurveTo(280, 394, 278, 340);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Tongue center crease
  ctx.strokeStyle = "#B64356";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(256, 344);
  ctx.lineTo(256, 372);
  ctx.stroke();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function drawPlaidBase(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number
) {
  // Deep charcoal-espresso flannel base
  ctx.fillStyle = "#262320";
  ctx.fillRect(0, 0, w, h);

  const cell = 64;
  // Horizontal & vertical warm brown-gray bands
  for (let i = 0; i < w; i += cell) {
    ctx.fillStyle = "rgba(86, 77, 69, 0.55)";
    ctx.fillRect(i, 0, 26, h);
    ctx.fillStyle = "rgba(216, 210, 200, 0.24)";
    ctx.fillRect(i + 28, 0, 12, h);
    ctx.fillStyle = "rgba(235, 229, 218, 0.52)";
    ctx.fillRect(i + 32, 0, 4, h);
  }
  for (let j = 0; j < h; j += cell) {
    ctx.fillStyle = "rgba(86, 77, 69, 0.5)";
    ctx.fillRect(0, j, w, 26);
    ctx.fillStyle = "rgba(216, 210, 200, 0.24)";
    ctx.fillRect(0, j + 28, w, 12);
    ctx.fillStyle = "rgba(235, 229, 218, 0.48)";
    ctx.fillRect(0, j + 32, w, 4);
  }

  // Subtle dark woven crosshatch lines for tactile flannel look
  ctx.fillStyle = "rgba(15, 13, 12, 0.35)";
  for (let i = 0; i < w; i += cell) {
    ctx.fillRect(i + 48, 0, 14, h);
  }
  for (let j = 0; j < h; j += cell) {
    ctx.fillRect(0, j + 48, w, 14);
  }
}

function createPlaidTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;
  drawPlaidBase(ctx, 512, 512);

  // Subtle jacket cuff at bottom of sleeve
  ctx.fillStyle = "rgba(0,0,0,0.28)";
  ctx.fillRect(0, 456, 512, 56);
  ctx.strokeStyle = "rgba(255,255,255,0.12)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 458);
  ctx.lineTo(512, 458);
  ctx.stroke();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createTorsoFrontTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  drawPlaidBase(ctx, 512, 512);

  // Center warm cream turtleneck sweater opening
  const sweaterX = 166;
  const sweaterW = 180;
  const grad = ctx.createLinearGradient(sweaterX, 0, sweaterX + sweaterW, 0);
  grad.addColorStop(0, "#C7C0B5");
  grad.addColorStop(0.18, "#E5E0D7");
  grad.addColorStop(0.5, "#EFEBE3");
  grad.addColorStop(0.82, "#E3DDD4");
  grad.addColorStop(1, "#C2BBB0");
  ctx.fillStyle = grad;
  ctx.fillRect(sweaterX, 0, sweaterW, 512);

  // Subtle vertical knit rib lines on sweater
  ctx.fillStyle = "rgba(110, 102, 92, 0.08)";
  for (let x = sweaterX + 6; x < sweaterX + sweaterW; x += 10) {
    ctx.fillRect(x, 0, 3, 512);
  }

  // Jacket inner edges casting slight shadow onto sweater
  ctx.fillStyle = "rgba(15, 13, 12, 0.35)";
  ctx.fillRect(sweaterX, 0, 10, 512);
  ctx.fillRect(sweaterX + sweaterW - 10, 0, 10, 512);

  // Jacket lapels / collar folds
  ctx.fillStyle = "#2E2926";
  ctx.strokeStyle = "rgba(220,215,205,0.22)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(166, 0);
  ctx.lineTo(132, 86);
  ctx.lineTo(166, 118);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(346, 0);
  ctx.lineTo(380, 86);
  ctx.lineTo(346, 118);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Left & Right chest flap pockets on flannel
  const drawPocket = (x: number) => {
    ctx.fillStyle = "rgba(20, 18, 16, 0.36)";
    ctx.strokeStyle = "rgba(228, 222, 212, 0.28)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(x, 154, 92, 94, 8);
    ctx.fill();
    ctx.stroke();

    // Flap line
    ctx.beginPath();
    ctx.moveTo(x, 182);
    ctx.lineTo(x + 46, 198);
    ctx.lineTo(x + 92, 182);
    ctx.stroke();

    // Small dark button
    ctx.fillStyle = "#141312";
    ctx.beginPath();
    ctx.arc(x + 46, 184, 5, 0, Math.PI * 2);
    ctx.fill();
  };
  drawPocket(42);
  drawPocket(378);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createDenimTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  // Washed dark charcoal denim
  const grad = ctx.createLinearGradient(0, 0, 512, 512);
  grad.addColorStop(0, "#1E2024");
  grad.addColorStop(0.45, "#2C2E33");
  grad.addColorStop(0.75, "#1A1C20");
  grad.addColorStop(1, "#141518");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle washed denim vertical grain
  for (let i = 0; i < 420; i++) {
    const x = (i * 37) % 512;
    const y = (i * 73) % 512;
    ctx.fillStyle =
      i % 2 === 0 ? "rgba(255,255,255,0.035)" : "rgba(0,0,0,0.08)";
    ctx.fillRect(x, y, 3, 28);
  }

  // Waistband + white contrast pocket stitching
  ctx.fillStyle = "#151619";
  ctx.fillRect(0, 0, 512, 62);
  ctx.strokeStyle = "rgba(225, 225, 230, 0.35)";
  ctx.lineWidth = 4;
  ctx.setLineDash([10, 8]);
  ctx.beginPath();
  ctx.moveTo(0, 56);
  ctx.lineTo(512, 56);
  ctx.stroke();

  // Front denim pocket curve
  ctx.beginPath();
  ctx.moveTo(28, 62);
  ctx.quadraticCurveTo(60, 175, 200, 190);
  ctx.stroke();
  ctx.setLineDash([]);

  // Metallic pocket rivet
  ctx.fillStyle = "#B4B8C0";
  ctx.beginPath();
  ctx.arc(198, 184, 7, 0, Math.PI * 2);
  ctx.fill();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createBandanaTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#ECEAE4";
  ctx.fillRect(0, 0, 256, 256);

  // Classic black paisley-inspired geometric bandana dots & border
  ctx.strokeStyle = "#18181B";
  ctx.lineWidth = 6;
  ctx.strokeRect(14, 14, 228, 228);

  ctx.fillStyle = "#18181B";
  for (let y = 36; y <= 220; y += 36) {
    for (let x = 36; x <= 220; x += 36) {
      ctx.beginPath();
      ctx.arc(x, y, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x + 14, y + 14, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createStudBaseplateTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#1A1C21";
  ctx.fillRect(0, 0, 256, 256);

  // Classic Roblox stud circles in matte charcoal
  for (let y = 32; y < 256; y += 64) {
    for (let x = 32; x < 256; x += 64) {
      ctx.beginPath();
      ctx.arc(x, y, 18, 0, Math.PI * 2);
      ctx.fillStyle = "#22252C";
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = "rgba(255,255,255,0.08)";
      ctx.stroke();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(3, 3);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function DeveloperAvatar3D() {
  const mountRef = useRef<HTMLDivElement>(null);
  const modeRef = useRef<StageMode>("roblox");
  const resetTriggerRef = useRef(0);

  const [mode, setMode] = useState<StageMode>("roblox");
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 460;
    const height = container.clientHeight || 460;

    // Scene & Camera (framed so full head, torso, denim leg, Korblox spike & pedestal show cleanly)
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 1.05, 10.3);
    camera.lookAt(0, 0.2, 0);

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // Studio 3-Point Architectural Lighting (No AI neon purple!)
    const ambientLight = new THREE.AmbientLight(0xf2efe9, 0.85);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfff5e4, 1.85);
    keyLight.position.set(4.5, 7.5, 5.5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 20;
    keyLight.shadow.bias = -0.001;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xcbd5e1, 0.72);
    fillLight.position.set(-5, 3, 3.5);
    scene.add(fillLight);

    // Subtle warm sand/amber studio rim light from behind
    const rimLight = new THREE.DirectionalLight(0xf0b84d, 1.1);
    rimLight.position.set(-2.5, 4.5, -5.5);
    scene.add(rimLight);

    // Procedural Textures
    const faceTex = createFaceTexture();
    const plaidTex = createPlaidTexture();
    const torsoFrontTex = createTorsoFrontTexture();
    const denimTex = createDenimTexture();
    const bandanaTex = createBandanaTexture();
    const baseplateTex = createStudBaseplateTexture();

    // Shared Materials
    const skinMat = new THREE.MeshStandardMaterial({
      color: 0xecd3bd,
      roughness: 0.65,
      metalness: 0.02,
    });
    const faceMat = new THREE.MeshStandardMaterial({
      map: faceTex,
      roughness: 0.62,
      metalness: 0.02,
    });
    const plaidMat = new THREE.MeshStandardMaterial({
      map: plaidTex,
      roughness: 0.85,
      metalness: 0.04,
    });
    const torsoFrontMat = new THREE.MeshStandardMaterial({
      map: torsoFrontTex,
      roughness: 0.82,
      metalness: 0.04,
    });
    const denimMat = new THREE.MeshStandardMaterial({
      map: denimTex,
      roughness: 0.88,
      metalness: 0.05,
    });
    const korbloxMat = new THREE.MeshStandardMaterial({
      color: 0x525c6b,
      roughness: 0.36,
      metalness: 0.52,
    });
    const korbloxDarkMat = new THREE.MeshStandardMaterial({
      color: 0x353c47,
      roughness: 0.42,
      metalness: 0.45,
    });
    const hairMainMat = new THREE.MeshStandardMaterial({
      color: 0xc2b8b0,
      roughness: 0.72,
      metalness: 0.05,
    });
    const hairShadeMat = new THREE.MeshStandardMaterial({
      color: 0xa59b93,
      roughness: 0.78,
      metalness: 0.04,
    });
    const glassesFrameMat = new THREE.MeshStandardMaterial({
      color: 0x111114,
      roughness: 0.22,
      metalness: 0.35,
    });
    const glassesLensMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.16,
      roughness: 0.05,
      metalness: 0.1,
    });
    const bandanaMat = new THREE.MeshStandardMaterial({
      map: bandanaTex,
      roughness: 0.85,
      side: THREE.DoubleSide,
    });
    const silverMat = new THREE.MeshStandardMaterial({
      color: 0xd4d8e0,
      roughness: 0.22,
      metalness: 0.9,
    });

    // Root turntable group
    const turntable = new THREE.Group();
    scene.add(turntable);

    // ================= ARCHITECTURAL PEDESTAL =================
    const pedestalGroup = new THREE.Group();
    pedestalGroup.position.y = -2.14;
    turntable.add(pedestalGroup);

    const basePlate = new THREE.Mesh(
      new THREE.CylinderGeometry(2.3, 2.48, 0.26, 6),
      new THREE.MeshStandardMaterial({
        map: baseplateTex,
        roughness: 0.78,
        metalness: 0.12,
      })
    );
    basePlate.receiveShadow = true;
    pedestalGroup.add(basePlate);

    // Sleek thin amber metallic accent rim wrapping the bottom edge (top stays dark Roblox studs)
    const baseRim = new THREE.Mesh(
      new THREE.CylinderGeometry(2.34, 2.52, 0.05, 6),
      new THREE.MeshStandardMaterial({
        color: 0xe5a93c,
        roughness: 0.35,
        metalness: 0.65,
      })
    );
    baseRim.position.y = -0.11;
    pedestalGroup.add(baseRim);

    // Matte slate architectural background blocks (homage to user's screenshot)
    const archBlockMat = new THREE.MeshStandardMaterial({
      color: 0x22252c,
      roughness: 0.85,
      metalness: 0.1,
    });
    const archSpecs = [
      { pos: [-1.85, 0.55, -1.25], size: [0.65, 1.15, 0.65] },
      { pos: [1.85, 0.68, -1.25], size: [0.7, 1.4, 0.6] },
      { pos: [-1.2, 0.35, -1.65], size: [0.5, 0.75, 0.5] },
      { pos: [1.2, 0.32, -1.65], size: [0.55, 0.7, 0.55] },
    ];
    archSpecs.forEach((spec) => {
      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(spec.size[0], spec.size[1], spec.size[2]),
        archBlockMat
      );
      mesh.position.set(spec.pos[0], spec.pos[1], spec.pos[2]);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      pedestalGroup.add(mesh);
    });

    // ================= 3D ROBLOX DEVELOPER AVATAR =================
    const avatar = new THREE.Group();
    avatar.position.y = 0.05;
    turntable.add(avatar);

    // --- TORSO ---
    const torsoMats = [
      plaidMat, // right
      plaidMat, // left
      plaidMat, // top
      plaidMat, // bottom
      torsoFrontMat, // front (flannel + cream turtleneck)
      plaidMat, // back
    ];
    const torso = new THREE.Mesh(new THREE.BoxGeometry(1.76, 1.76, 0.9), torsoMats);
    torso.position.y = 0.55;
    torso.castShadow = true;
    torso.receiveShadow = true;
    avatar.add(torso);

    // Cream turtleneck collar around neck
    const collar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.46, 0.22, 16),
      new THREE.MeshStandardMaterial({ color: 0xe6e1d7, roughness: 0.85 })
    );
    collar.position.y = 1.48;
    avatar.add(collar);

    // --- HEAD GROUP ---
    const headGroup = new THREE.Group();
    headGroup.position.y = 2.02;
    avatar.add(headGroup);

    // Classic slightly rounded Roblox head block
    const headMaterials = [
      skinMat,
      skinMat,
      skinMat,
      skinMat,
      faceMat, // front face
      skinMat,
    ];
    const headMesh = new THREE.Mesh(
      new THREE.BoxGeometry(1.06, 1.04, 1.02),
      headMaterials
    );
    headMesh.castShadow = true;
    headGroup.add(headMesh);

    // --- 3D BLACK RECTANGULAR GLASSES ---
    const glassesGroup = new THREE.Group();
    glassesGroup.position.set(0, 0.03, 0.53);
    headGroup.add(glassesGroup);

    const makeLensFrame = (xOffset: number) => {
      const frame = new THREE.Group();
      frame.position.x = xOffset;

      const topBar = new THREE.Mesh(
        new THREE.BoxGeometry(0.42, 0.05, 0.06),
        glassesFrameMat
      );
      topBar.position.y = 0.14;
      const botBar = new THREE.Mesh(
        new THREE.BoxGeometry(0.42, 0.05, 0.06),
        glassesFrameMat
      );
      botBar.position.y = -0.14;
      const leftBar = new THREE.Mesh(
        new THREE.BoxGeometry(0.05, 0.32, 0.06),
        glassesFrameMat
      );
      leftBar.position.x = -0.19;
      const rightBar = new THREE.Mesh(
        new THREE.BoxGeometry(0.05, 0.32, 0.06),
        glassesFrameMat
      );
      rightBar.position.x = 0.19;
      const lens = new THREE.Mesh(
        new THREE.PlaneGeometry(0.34, 0.24),
        glassesLensMat
      );

      frame.add(topBar, botBar, leftBar, rightBar, lens);
      return frame;
    };

    glassesGroup.add(makeLensFrame(-0.24));
    glassesGroup.add(makeLensFrame(0.24));

    const noseBridge = new THREE.Mesh(
      new THREE.BoxGeometry(0.12, 0.045, 0.06),
      glassesFrameMat
    );
    noseBridge.position.y = 0.06;
    glassesGroup.add(noseBridge);

    // Glasses temple arms going back to sides of head
    const leftTemple = new THREE.Mesh(
      new THREE.BoxGeometry(0.04, 0.045, 0.62),
      glassesFrameMat
    );
    leftTemple.position.set(-0.52, 0.08, -0.28);
    const rightTemple = leftTemple.clone();
    rightTemple.position.x = 0.52;
    glassesGroup.add(leftTemple, rightTemple);

    // --- 3D FLUFFY ASH-SILVER MIDDLE-PART HAIR ---
    const hairGroup = new THREE.Group();
    headGroup.add(hairGroup);

    // Main voluminous crown left & right halves (creating clean middle part)
    const leftCrown = new THREE.Mesh(
      new THREE.SphereGeometry(0.56, 16, 14),
      hairMainMat
    );
    leftCrown.scale.set(0.95, 0.72, 1.05);
    leftCrown.position.set(-0.24, 0.44, -0.02);
    leftCrown.castShadow = true;
    hairGroup.add(leftCrown);

    const rightCrown = leftCrown.clone();
    rightCrown.position.x = 0.24;
    hairGroup.add(rightCrown);

    // Back hair volume
    const backHair = new THREE.Mesh(
      new THREE.BoxGeometry(1.22, 0.96, 0.42),
      hairShadeMat
    );
    backHair.position.set(0, 0.08, -0.44);
    backHair.castShadow = true;
    hairGroup.add(backHair);

    // Side fluffy hair locks framing face
    const sideTuftGeo = new THREE.BoxGeometry(0.24, 0.72, 0.64);
    const leftSideHair = new THREE.Mesh(sideTuftGeo, hairMainMat);
    leftSideHair.position.set(-0.56, 0.14, -0.08);
    leftSideHair.rotation.z = 0.12;
    hairGroup.add(leftSideHair);

    const rightSideHair = new THREE.Mesh(sideTuftGeo, hairMainMat);
    rightSideHair.position.set(0.56, 0.14, -0.08);
    rightSideHair.rotation.z = -0.12;
    hairGroup.add(rightSideHair);

    // Sculpted fluffy curved front middle-part bangs (rounded soft strands)
    const bangSpecs = [
      { pos: [-0.42, 0.34, 0.44], rot: [0.14, 0.2, 0.32], scale: [0.22, 0.34, 0.16] },
      { pos: [-0.22, 0.42, 0.49], rot: [0.2, 0.08, 0.16], scale: [0.2, 0.28, 0.15] },
      { pos: [0.22, 0.42, 0.49], rot: [0.2, -0.08, -0.16], scale: [0.2, 0.28, 0.15] },
      { pos: [0.42, 0.34, 0.44], rot: [0.14, -0.2, -0.32], scale: [0.22, 0.34, 0.16] },
    ];
    bangSpecs.forEach((b, i) => {
      const bang = new THREE.Mesh(
        new THREE.SphereGeometry(1, 12, 10),
        i % 2 === 0 ? hairMainMat : hairShadeMat
      );
      bang.scale.set(b.scale[0], b.scale[1], b.scale[2]);
      bang.position.set(b.pos[0], b.pos[1], b.pos[2]);
      bang.rotation.set(b.rot[0], b.rot[1], b.rot[2]);
      hairGroup.add(bang);
    });

    // --- LEFT & RIGHT ARMS (Blocky Flannel Sleeves) ---
    const leftArmPivot = new THREE.Group();
    leftArmPivot.position.set(-1.32, 1.38, 0);
    avatar.add(leftArmPivot);

    const leftArm = new THREE.Mesh(
      new THREE.BoxGeometry(0.84, 1.72, 0.86),
      plaidMat
    );
    leftArm.position.y = -0.82;
    leftArm.castShadow = true;
    leftArmPivot.add(leftArm);
    leftArmPivot.rotation.z = 0.06;

    const rightArmPivot = new THREE.Group();
    rightArmPivot.position.set(1.32, 1.38, 0);
    avatar.add(rightArmPivot);

    const rightArm = new THREE.Mesh(
      new THREE.BoxGeometry(0.84, 1.72, 0.86),
      plaidMat
    );
    rightArm.position.y = -0.82;
    rightArm.castShadow = true;
    rightArmPivot.add(rightArm);
    rightArmPivot.rotation.z = -0.06;

    // --- LEFT LEG (Washed Black Denim — Viewer's Right, Character's Left) ---
    const denimLeg = new THREE.Mesh(
      new THREE.BoxGeometry(0.86, 1.66, 0.88),
      denimMat
    );
    denimLeg.position.set(0.45, -1.16, 0);
    denimLeg.castShadow = true;
    denimLeg.receiveShadow = true;
    avatar.add(denimLeg);

    // --- RIGHT LEG (Korblox Deathspeaker Spiky Leg — Viewer's Left, Character's Right) ---
    const korbloxGroup = new THREE.Group();
    korbloxGroup.position.set(-0.46, -0.35, 0);
    avatar.add(korbloxGroup);

    const korbloxThigh = new THREE.Mesh(
      new THREE.ConeGeometry(0.32, 0.85, 5),
      korbloxMat
    );
    korbloxThigh.rotation.x = Math.PI;
    korbloxThigh.position.y = -0.35;
    korbloxThigh.castShadow = true;
    korbloxGroup.add(korbloxThigh);

    const korbloxKnee = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.24, 0),
      korbloxDarkMat
    );
    korbloxKnee.position.set(0.02, -0.68, 0.08);
    korbloxGroup.add(korbloxKnee);

    const korbloxSpike = new THREE.Mesh(
      new THREE.ConeGeometry(0.22, 1.15, 5),
      korbloxMat
    );
    korbloxSpike.rotation.x = Math.PI;
    korbloxSpike.rotation.z = -0.08;
    korbloxSpike.position.set(-0.04, -1.12, 0);
    korbloxSpike.castShadow = true;
    korbloxGroup.add(korbloxSpike);

    // --- WHITE PAISLEY BANDANA & SILVER HIP CHAIN (Hanging on Korblox hip) ---
    const bandana = new THREE.Mesh(
      new THREE.ConeGeometry(0.34, 0.82, 4),
      bandanaMat
    );
    bandana.rotation.x = Math.PI;
    bandana.rotation.y = Math.PI / 4;
    bandana.rotation.z = 0.22;
    bandana.scale.set(0.85, 1, 0.42);
    bandana.position.set(-0.82, -0.65, 0.24);
    bandana.castShadow = true;
    avatar.add(bandana);

    // Metallic silver waist chain links
    const chainGroup = new THREE.Group();
    chainGroup.position.set(-0.86, -0.34, 0.32);
    avatar.add(chainGroup);
    for (let i = 0; i < 6; i++) {
      const link = new THREE.Mesh(
        new THREE.TorusGeometry(0.055, 0.016, 8, 12),
        silverMat
      );
      link.position.set(-i * 0.02, -i * 0.075, 0.04);
      link.rotation.y = i % 2 === 0 ? 0.3 : 1.3;
      chainGroup.add(link);
    }

    // ================= FLOATING 3D STUDIO PROPS (MODE SWITCHABLE) =================
    const robloxPropsGroup = new THREE.Group();
    turntable.add(robloxPropsGroup);

    const voxelAmber = new THREE.MeshStandardMaterial({
      color: 0xe5a93c,
      roughness: 0.35,
      metalness: 0.2,
    });
    const voxelBone = new THREE.MeshStandardMaterial({
      color: 0xe8e4dc,
      roughness: 0.45,
      metalness: 0.1,
    });
    const voxelSlate = new THREE.MeshStandardMaterial({
      color: 0x3b4252,
      roughness: 0.5,
      metalness: 0.25,
    });

    const createMiniRobloxBlock = (
      mat: THREE.Material,
      scale: number,
      x: number,
      y: number,
      z: number
    ) => {
      const g = new THREE.Group();
      const body = new THREE.Mesh(
        new THREE.BoxGeometry(scale, scale * 0.72, scale),
        mat
      );
      body.castShadow = true;
      g.add(body);
      const studGeo = new THREE.CylinderGeometry(
        scale * 0.16,
        scale * 0.16,
        scale * 0.14,
        12
      );
      [
        [-scale * 0.24, -scale * 0.24],
        [scale * 0.24, -scale * 0.24],
        [-scale * 0.24, scale * 0.24],
        [scale * 0.24, scale * 0.24],
      ].forEach(([sx, sz]) => {
        const stud = new THREE.Mesh(studGeo, mat);
        stud.position.set(sx, scale * 0.42, sz);
        g.add(stud);
      });
      g.position.set(x, y, z);
      return g;
    };

    const block1 = createMiniRobloxBlock(voxelAmber, 0.46, 2.05, 1.55, 0.55);
    const block2 = createMiniRobloxBlock(voxelBone, 0.38, -2.15, 1.85, 0.35);
    const block3 = createMiniRobloxBlock(voxelSlate, 0.42, 1.85, -0.35, 1.15);
    robloxPropsGroup.add(block1, block2, block3);

    // Web Dev 3D floating glass UI panels + wireframe cube
    const webPropsGroup = new THREE.Group();
    webPropsGroup.visible = false;
    turntable.add(webPropsGroup);

    const cardFrameMat = new THREE.MeshStandardMaterial({
      color: 0x1b1f27,
      roughness: 0.3,
      metalness: 0.4,
    });
    const codeBarMat = new THREE.MeshStandardMaterial({
      color: 0xe5a93c,
      roughness: 0.3,
      metalness: 0.2,
    });
    const codeWhiteMat = new THREE.MeshStandardMaterial({
      color: 0xf4f2ee,
      roughness: 0.4,
    });

    const createFloatingCodeCard = (x: number, y: number, z: number, ry: number) => {
      const card = new THREE.Group();
      const plate = new THREE.Mesh(
        new THREE.BoxGeometry(1.05, 0.68, 0.06),
        cardFrameMat
      );
      card.add(plate);
      const bar1 = new THREE.Mesh(
        new THREE.BoxGeometry(0.42, 0.06, 0.07),
        codeBarMat
      );
      bar1.position.set(-0.22, 0.16, 0.02);
      const bar2 = new THREE.Mesh(
        new THREE.BoxGeometry(0.76, 0.05, 0.07),
        codeWhiteMat
      );
      bar2.position.set(-0.05, 0.02, 0.02);
      const bar3 = new THREE.Mesh(
        new THREE.BoxGeometry(0.58, 0.05, 0.07),
        codeWhiteMat
      );
      bar3.position.set(-0.14, -0.12, 0.02);
      card.add(bar1, bar2, bar3);
      card.position.set(x, y, z);
      card.rotation.y = ry;
      return card;
    };

    const webCard1 = createFloatingCodeCard(2.15, 1.5, 0.55, -0.45);
    const webCard2 = createFloatingCodeCard(-2.15, 1.65, 0.4, 0.45);
    const wireCube = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.32, 0),
      new THREE.MeshStandardMaterial({
        color: 0xf0b84d,
        wireframe: true,
      })
    );
    wireCube.position.set(1.8, -0.2, 1.1);
    webPropsGroup.add(webCard1, webCard2, wireCube);

    // ================= INTERACTIVE DRAG & HOVER CONTROLS =================
    let isPointerDown = false;
    let prevX = 0;
    let prevY = 0;
    let targetRotY = -0.22;
    let targetRotX = 0.04;
    let currentRotY = -0.22;
    let currentRotX = 0.04;
    let hoverOffsetX = 0;
    let hoverOffsetY = 0;
    let lastResetCount = resetTriggerRef.current;

    const domEl = renderer.domElement;

    const onPointerDown = (e: PointerEvent) => {
      isPointerDown = true;
      setIsDragging(true);
      prevX = e.clientX;
      prevY = e.clientY;
      domEl.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = domEl.getBoundingClientRect();
      hoverOffsetX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.28;
      hoverOffsetY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.14;

      if (!isPointerDown) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;

      targetRotY += dx * 0.011;
      targetRotX = Math.max(-0.35, Math.min(0.4, targetRotX + dy * 0.006));
    };

    const onPointerUp = (e: PointerEvent) => {
      isPointerDown = false;
      setIsDragging(false);
      if (domEl.hasPointerCapture(e.pointerId)) {
        domEl.releasePointerCapture(e.pointerId);
      }
    };

    const onPointerLeave = () => {
      hoverOffsetX = 0;
      hoverOffsetY = 0;
    };

    domEl.addEventListener("pointerdown", onPointerDown);
    domEl.addEventListener("pointermove", onPointerMove);
    domEl.addEventListener("pointerup", onPointerUp);
    domEl.addEventListener("pointercancel", onPointerUp);
    domEl.addEventListener("pointerleave", onPointerLeave);

    // ResizeObserver for crisp responsive canvas
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width;
        const h = entry.contentRect.height;
        if (w > 0 && h > 0) {
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        }
      }
    });
    resizeObserver.observe(container);

    // Animation Loop
    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (resetTriggerRef.current !== lastResetCount) {
        lastResetCount = resetTriggerRef.current;
        targetRotY = -0.22;
        targetRotX = 0.04;
      }

      // Gentle auto-drift when not dragging
      if (!isPointerDown) {
        targetRotY += 0.0022;
      }

      currentRotY += (targetRotY + hoverOffsetX - currentRotY) * 0.08;
      currentRotX += (targetRotX + hoverOffsetY - currentRotX) * 0.08;

      turntable.rotation.y = currentRotY;
      turntable.rotation.x = currentRotX;

      // Subtle living character idle animation
      avatar.position.y = 0.05 + Math.sin(t * 2.1) * 0.045;
      headGroup.rotation.y = Math.sin(t * 1.15) * 0.09;
      headGroup.rotation.z = Math.sin(t * 0.9) * 0.025;
      leftArmPivot.rotation.x = Math.sin(t * 2.1) * 0.07;
      rightArmPivot.rotation.x = -Math.sin(t * 2.1) * 0.07;

      // Toggle 3D mode props cleanly
      const isRoblox = modeRef.current === "roblox";
      robloxPropsGroup.visible = isRoblox;
      webPropsGroup.visible = !isRoblox;

      if (isRoblox) {
        block1.position.y = 1.55 + Math.sin(t * 2.0) * 0.14;
        block1.rotation.y = t * 0.7;
        block1.rotation.x = Math.sin(t * 0.9) * 0.25;

        block2.position.y = 1.85 + Math.cos(t * 1.7) * 0.12;
        block2.rotation.y = -t * 0.6;

        block3.position.y = -0.35 + Math.sin(t * 2.4 + 1) * 0.12;
        block3.rotation.y = t * 0.5;
      } else {
        webCard1.position.y = 1.5 + Math.sin(t * 1.9) * 0.12;
        webCard2.position.y = 1.65 + Math.cos(t * 1.6) * 0.12;
        wireCube.rotation.x = t * 0.7;
        wireCube.rotation.y = t * 0.9;
        wireCube.position.y = -0.2 + Math.sin(t * 2.2) * 0.12;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      domEl.removeEventListener("pointerdown", onPointerDown);
      domEl.removeEventListener("pointermove", onPointerMove);
      domEl.removeEventListener("pointerup", onPointerUp);
      domEl.removeEventListener("pointercancel", onPointerUp);
      domEl.removeEventListener("pointerleave", onPointerLeave);

      faceTex.dispose();
      plaidTex.dispose();
      torsoFrontTex.dispose();
      denimTex.dispose();
      bandanaTex.dispose();
      baseplateTex.dispose();

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });

      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-[#26282e] bg-[#141519] shadow-[0_30px_90px_rgba(0,0,0,0.65)]">
      {/* Subtle studio top spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_15%,rgba(229,169,60,0.12),transparent_58%),radial-gradient(circle_at_50%_100%,rgba(255,255,255,0.04),transparent_50%)]"
      />

      {/* Top HUD bar */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/[0.07] px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#25D366]" />
          <span className="font-mono text-[11px] font-medium tracking-wide text-[#d4d2cd]">
            DEV AVATAR 3D • INTERACTIVE
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            resetTriggerRef.current += 1;
          }}
          title="Reset sudut kamera 3D"
          className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-zinc-300 transition hover:bg-white/[0.09] hover:text-white"
        >
          <RotateCcw className="h-3 w-3" />
          Reset
        </button>
      </div>

      {/* WebGL 3D Canvas Container */}
      <div
        ref={mountRef}
        className={`relative h-[380px] w-full select-none sm:h-[430px] ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      />

      {/* Floating drag instruction pill */}
      <div className="pointer-events-none absolute right-4 bottom-20 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#0d0e11]/85 px-3 py-1 font-mono text-[10px] text-zinc-300 backdrop-blur-md">
        <Move3d className="h-3.5 w-3.5 text-[#E5A93C]" />
        Drag untuk putar 360°
      </div>

      {/* Bottom Interactive Mode Switcher */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] bg-[#101114]/90 px-4 py-3">
        <div className="flex rounded-xl border border-white/10 bg-black/40 p-1">
          <button
            type="button"
            onClick={() => setMode("roblox")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              mode === "roblox"
                ? "bg-[#F4F2EE] text-[#0D0E10]"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <Boxes className="h-3.5 w-3.5" />
            Mode Map Roblox
          </button>
          <button
            type="button"
            onClick={() => setMode("web")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              mode === "web"
                ? "bg-[#F4F2EE] text-[#0D0E10]"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <Code2 className="h-3.5 w-3.5" />
            Mode Web Dev
          </button>
        </div>

        <span className="font-mono text-[11px] text-[#E5A93C]">
          {mode === "roblox" ? "Roblox Studio Builder" : "Next.js Developer"}
        </span>
      </div>
    </div>
  );
}
