"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Move3d, Pause, Play, RotateCcw } from "lucide-react";

type ViewPreset = "front" | "back";

/**
 * Generates a curved, tapered 3D sculpted hair lock mesh along a CatmullRomCurve3.
 * Produces smooth layered anime/K-pop middle-part Roblox UGC hair instead of blocky primitives.
 */
function createHairLockGeometry(
  points: [number, number, number][],
  baseWidth: number,
  baseThickness: number,
  tubularSegments = 16
): THREE.BufferGeometry {
  const curve = new THREE.CatmullRomCurve3(
    points.map((p) => new THREE.Vector3(p[0], p[1], p[2]))
  );
  const frames = curve.computeFrenetFrames(tubularSegments, false);
  const radialSegments = 6;

  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= tubularSegments; i++) {
    const t = i / tubularSegments;
    const center = curve.getPointAt(t);

    // Taper smoothly: slight swell near root-mid, crisp feathered point at tip
    const widthFactor =
      t < 0.2
        ? 0.68 + (t / 0.2) * 0.32
        : Math.max(0.03, Math.pow(1 - (t - 0.2) / 0.8, 0.85));
    const thickFactor =
      t < 0.25
        ? 0.7 + (t / 0.25) * 0.3
        : Math.max(0.03, Math.pow(1 - (t - 0.25) / 0.75, 1.05));

    const w = baseWidth * widthFactor;
    const th = baseThickness * thickFactor;

    const N = frames.normals[i];
    const B = frames.binormals[i];

    // Orient ribbon width horizontally-ish relative to radial direction from head center
    const radialOut = new THREE.Vector3(center.x, 0, center.z);
    if (radialOut.lengthSq() < 0.0001) radialOut.set(0, 0, 1);
    radialOut.normalize();

    const tangent = frames.tangents[i];
    let side = new THREE.Vector3().crossVectors(tangent, radialOut);
    if (side.lengthSq() < 0.0001) side = B.clone();
    else side.normalize();
    const out = new THREE.Vector3().crossVectors(side, tangent).normalize();

    for (let j = 0; j <= radialSegments; j++) {
      const angle = (j / radialSegments) * Math.PI * 2;
      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);

      // Slightly arched crescent cross-section for natural layered hair volume
      const vx = center.x + side.x * cosA * w + out.x * sinA * th;
      const vy = center.y + side.y * cosA * w + out.y * sinA * th;
      const vz = center.z + side.z * cosA * w + out.z * sinA * th;

      positions.push(vx, vy, vz);
      uvs.push(j / radialSegments, t);
    }
  }

  const stride = radialSegments + 1;
  for (let i = 0; i < tubularSegments; i++) {
    for (let j = 0; j < radialSegments; j++) {
      const a = i * stride + j;
      const b = (i + 1) * stride + j;
      const c = (i + 1) * stride + (j + 1);
      const d = i * stride + (j + 1);
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Crisp transparent face overlay texture matching the exact Roblox avatar expression:
 * chill horizontal closed eyes + soft brows + playful tongue-out smile.
 */
function createFaceDecalTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;
  ctx.clearRect(0, 0, 512, 512);

  // Subtle eyebrows peeking near upper glass rim
  ctx.strokeStyle = "#3E342E";
  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(154, 186);
  ctx.quadraticCurveTo(182, 178, 208, 184);
  ctx.moveTo(304, 184);
  ctx.quadraticCurveTo(330, 178, 358, 186);
  ctx.stroke();

  // Exact horizontal closed chill eyes (-- --)
  ctx.fillStyle = "#121215";
  ctx.beginPath();
  ctx.roundRect(142, 232, 74, 13, 6);
  ctx.roundRect(296, 232, 74, 13, 6);
  ctx.fill();

  // Playful open smile line
  ctx.strokeStyle = "#141418";
  ctx.lineWidth = 9;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(222, 324);
  ctx.quadraticCurveTo(256, 330, 290, 324);
  ctx.stroke();

  // Rosy pink sticking-out tongue
  ctx.fillStyle = "#DC596C";
  ctx.strokeStyle = "#141418";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(232, 327);
  ctx.quadraticCurveTo(230, 378, 256, 380);
  ctx.quadraticCurveTo(282, 378, 280, 327);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Subtle tongue highlight
  ctx.fillStyle = "rgba(255, 195, 205, 0.35)";
  ctx.beginPath();
  ctx.ellipse(248, 352, 7, 13, -0.15, 0, Math.PI * 2);
  ctx.fill();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * Hair strand gradient texture (darker warm roots near center part, soft silvery-ash highlights along shafts).
 */
function createHairStrandTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;

  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0.0, "#7D706B");
  grad.addColorStop(0.18, "#B8ADA7");
  grad.addColorStop(0.55, "#CFC5BF");
  grad.addColorStop(0.85, "#BDB2AC");
  grad.addColorStop(1.0, "#9E938D");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  // Fine vertical hair fiber striations
  for (let x = 0; x < 256; x += 4) {
    ctx.fillStyle =
      x % 8 === 0 ? "rgba(255, 252, 248, 0.14)" : "rgba(55, 45, 40, 0.1)";
    ctx.fillRect(x, 0, 2, 256);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * Crisp white paisley bandana pattern matching the user's hip bandana.
 */
function createBandanaTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#ECEBE7";
  ctx.fillRect(0, 0, 512, 512);

  // Outer intricate black paisley border frame
  ctx.strokeStyle = "#1E1E22";
  ctx.lineWidth = 8;
  ctx.strokeRect(22, 22, 468, 468);
  ctx.lineWidth = 3;
  ctx.strokeRect(36, 36, 440, 440);

  // Dotted border band
  ctx.fillStyle = "#1E1E22";
  for (let i = 48; i <= 464; i += 22) {
    ctx.beginPath();
    ctx.arc(i, 52, 4, 0, Math.PI * 2);
    ctx.arc(i, 460, 4, 0, Math.PI * 2);
    ctx.arc(52, i, 4, 0, Math.PI * 2);
    ctx.arc(460, i, 4, 0, Math.PI * 2);
    ctx.fill();
  }

  // Paisley teardrops & floral clusters inside
  const drawPaisley = (cx: number, cy: number, scale: number, rot: number) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    ctx.scale(scale, scale);
    ctx.fillStyle = "#222328";
    ctx.beginPath();
    ctx.moveTo(0, -26);
    ctx.bezierCurveTo(22, -16, 22, 18, 0, 26);
    ctx.bezierCurveTo(-18, 18, -16, -6, 0, -26);
    ctx.fill();

    ctx.fillStyle = "#ECEBE7";
    ctx.beginPath();
    ctx.arc(2, 6, 8, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#222328";
    ctx.beginPath();
    ctx.arc(2, 6, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  for (let y = 110; y <= 410; y += 75) {
    for (let x = 110; x <= 410; x += 75) {
      drawPaisley(x, y, 0.72, ((x + y) % 3) * 0.8);
      ctx.fillStyle = "#222328";
      ctx.beginPath();
      ctx.arc(x + 32, y + 28, 3, 0, Math.PI * 2);
      ctx.arc(x - 24, y + 32, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Subtle fabric fold shading
  const shade = ctx.createLinearGradient(0, 0, 512, 0);
  shade.addColorStop(0, "rgba(0,0,0,0.08)");
  shade.addColorStop(0.35, "rgba(255,255,255,0.05)");
  shade.addColorStop(0.65, "rgba(0,0,0,0.1)");
  shade.addColorStop(1, "rgba(0,0,0,0.05)");
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, 512, 512);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * Soft circular ground contact shadow texture for realistic studio grounding.
 */
function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;
  const grad = ctx.createRadialGradient(128, 128, 16, 128, 128, 120);
  grad.addColorStop(0, "rgba(0, 0, 0, 0.62)");
  grad.addColorStop(0.55, "rgba(0, 0, 0, 0.25)");
  grad.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

export function DeveloperAvatar3D() {
  const mountRef = useRef<HTMLDivElement>(null);
  const targetRotYRef = useRef(-0.18);
  const targetRotXRef = useRef(0.05);
  const autoSpinRef = useRef(true);

  const [activeView, setActiveView] = useState<ViewPreset>("front");
  const [autoSpin, setAutoSpin] = useState(true);
  const [isDragging, setIsDragging] = useState(false);

  const jumpToView = (view: ViewPreset) => {
    setActiveView(view);
    setAutoSpin(false);
    autoSpinRef.current = false;
    targetRotXRef.current = 0.05;
    targetRotYRef.current = view === "front" ? -0.14 : Math.PI - 0.14;
  };

  const toggleAutoSpin = () => {
    setAutoSpin((prev) => {
      autoSpinRef.current = !prev;
      return !prev;
    });
  };

  const resetCamera = () => {
    setActiveView("front");
    setAutoSpin(true);
    autoSpinRef.current = true;
    targetRotYRef.current = -0.18;
    targetRotXRef.current = 0.05;
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 480;
    const height = container.clientHeight || 440;

    // Scene & Camera — exact balanced studio portrait framing
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(31, width / height, 0.1, 100);
    camera.position.set(0, 0.35, 11.4);
    camera.lookAt(0, -0.25, 0);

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
    renderer.toneMappingExposure = 1.06;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // Soft Studio Lighting (matches Roblox Avatar Editor neutral studio look)
    const hemiLight = new THREE.HemisphereLight(0xf6f3ee, 0x262830, 1.05);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff8ee, 1.55);
    keyLight.position.set(4, 7, 7);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.bias = -0.0008;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xdbe2ec, 0.7);
    fillLight.position.set(-6, 3, 4);
    scene.add(fillLight);

    const backRimLight = new THREE.DirectionalLight(0xf3d49b, 0.78);
    backRimLight.position.set(-2, 5, -7);
    scene.add(backRimLight);

    // Load exact cropped photo textures from public/textures/avatar/
    const loader = new THREE.TextureLoader();
    const loadTex = (path: string) => {
      const tex = loader.load(path);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
      return tex;
    };

    const torsoFrontTex = loadTex("/textures/avatar/torso-front.png");
    const torsoBackTex = loadTex("/textures/avatar/torso-back.png");
    const sleeveTex = loadTex("/textures/avatar/arm-sleeve.png");
    const denimFrontTex = loadTex("/textures/avatar/denim-front.png");
    const denimBackTex = loadTex("/textures/avatar/denim-back.png");

    // Procedural detail textures
    const faceDecalTex = createFaceDecalTexture();
    const hairTex = createHairStrandTexture();
    const bandanaTex = createBandanaTexture();
    const contactShadowTex = createContactShadowTexture();

    // Shared Materials
    const skinMat = new THREE.MeshStandardMaterial({
      color: 0xe6cfb6,
      roughness: 0.62,
      metalness: 0.02,
    });
    const torsoFrontMat = new THREE.MeshStandardMaterial({
      map: torsoFrontTex,
      roughness: 0.85,
      metalness: 0.04,
    });
    const torsoBackMat = new THREE.MeshStandardMaterial({
      map: torsoBackTex,
      roughness: 0.85,
      metalness: 0.04,
    });
    const sleeveMat = new THREE.MeshStandardMaterial({
      map: sleeveTex,
      roughness: 0.85,
      metalness: 0.04,
    });
    const denimFrontMat = new THREE.MeshStandardMaterial({
      map: denimFrontTex,
      roughness: 0.88,
      metalness: 0.05,
    });
    const denimBackMat = new THREE.MeshStandardMaterial({
      map: denimBackTex,
      roughness: 0.88,
      metalness: 0.05,
    });
    const denimSideMat = new THREE.MeshStandardMaterial({
      color: 0x16171b,
      roughness: 0.9,
      metalness: 0.05,
    });
    const korbloxMat = new THREE.MeshStandardMaterial({
      color: 0x56606e,
      roughness: 0.42,
      metalness: 0.32,
      flatShading: true,
    });
    const hairMainMat = new THREE.MeshStandardMaterial({
      map: hairTex,
      color: 0xffffff,
      roughness: 0.68,
      metalness: 0.04,
    });
    const hairInnerMat = new THREE.MeshStandardMaterial({
      map: hairTex,
      color: 0xf4efec,
      roughness: 0.72,
      metalness: 0.03,
    });
    const glassesFrameMat = new THREE.MeshStandardMaterial({
      color: 0x101013,
      roughness: 0.2,
      metalness: 0.28,
    });
    const glassesLensMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.12,
      roughness: 0.04,
      metalness: 0.1,
    });
    const bandanaMat = new THREE.MeshStandardMaterial({
      map: bandanaTex,
      roughness: 0.84,
      metalness: 0.02,
      side: THREE.DoubleSide,
    });
    const silverMat = new THREE.MeshStandardMaterial({
      color: 0xd8dce4,
      roughness: 0.22,
      metalness: 0.88,
    });

    // Subtle matte architectural studio blocks in background (not rotating with character)
    const bgBlocksGroup = new THREE.Group();
    scene.add(bgBlocksGroup);
    const bgBlockMat = new THREE.MeshStandardMaterial({
      color: 0x1d2027,
      roughness: 0.92,
      metalness: 0.04,
    });
    [
      { pos: [-4.4, -1.3, -4.6], size: [1.8, 3.8, 1.8] },
      { pos: [-2.6, -1.8, -5.4], size: [2.2, 2.8, 1.8] },
      { pos: [2.4, -1.1, -5.2], size: [2.2, 4.4, 2.0] },
      { pos: [4.5, -1.7, -4.4], size: [1.8, 3.0, 1.8] },
    ].forEach((b) => {
      const m = new THREE.Mesh(
        new THREE.BoxGeometry(b.size[0], b.size[1], b.size[2]),
        bgBlockMat
      );
      m.position.set(b.pos[0], b.pos[1], b.pos[2]);
      bgBlocksGroup.add(m);
    });

    // Root turntable holding avatar + subtle grounded studio shadow
    const turntable = new THREE.Group();
    scene.add(turntable);

    // Clean grounded contact shadow disc right under feet (y = -3.02)
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(4.2, 4.2),
      new THREE.MeshBasicMaterial({
        map: contactShadowTex,
        transparent: true,
        depthWrite: false,
      })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -3.01;
    turntable.add(shadowPlane);

    // Subtle studio floor ring (thin matte charcoal disc with hairline rim)
    const floorRing = new THREE.Mesh(
      new THREE.RingGeometry(1.95, 2.02, 48),
      new THREE.MeshBasicMaterial({
        color: 0xe5a93c,
        transparent: true,
        opacity: 0.28,
        side: THREE.DoubleSide,
      })
    );
    floorRing.rotation.x = -Math.PI / 2;
    floorRing.position.y = -3.0;
    turntable.add(floorRing);

    // ================= PRECISION ROBLOX R6 AVATAR =================
    const avatar = new THREE.Group();
    turntable.add(avatar);

    // 1. TORSO (exact 2.0 × 2.0 × 1.0 Roblox R6 proportions)
    const torso = new THREE.Mesh(new THREE.BoxGeometry(2.0, 2.0, 1.0), [
      sleeveMat, // +x (left side)
      sleeveMat, // -x (right side)
      torsoBackMat, // +y (top shoulders)
      denimSideMat, // -y (bottom)
      torsoFrontMat, // +z (front flannel + cream turtleneck)
      torsoBackMat, // -z (back flannel)
    ]);
    torso.position.set(0, 0, 0);
    torso.castShadow = true;
    torso.receiveShadow = true;
    avatar.add(torso);

    // 2. ARMS (exact 1.0 × 2.0 × 1.0 snugly flush against torso sides!)
    const armMaterials = [
      sleeveMat,
      sleeveMat,
      sleeveMat,
      skinMat, // subtle skin hand/wrist underside just like real avatar
      sleeveMat,
      sleeveMat,
    ];

    // Character's Left Arm (viewer's right)
    const leftArmPivot = new THREE.Group();
    leftArmPivot.position.set(1.505, 0.92, 0);
    avatar.add(leftArmPivot);
    const leftArm = new THREE.Mesh(
      new THREE.BoxGeometry(0.99, 2.0, 0.99),
      armMaterials
    );
    leftArm.position.y = -0.92;
    leftArm.castShadow = true;
    leftArm.receiveShadow = true;
    leftArmPivot.add(leftArm);

    // Character's Right Arm (viewer's left)
    const rightArmPivot = new THREE.Group();
    rightArmPivot.position.set(-1.505, 0.92, 0);
    avatar.add(rightArmPivot);
    const rightArm = new THREE.Mesh(
      new THREE.BoxGeometry(0.99, 2.0, 0.99),
      armMaterials
    );
    rightArm.position.y = -0.92;
    rightArm.castShadow = true;
    rightArm.receiveShadow = true;
    rightArmPivot.add(rightArm);

    // 3. LEFT LEG — Distressed Black Denim with Studded Belt & Gothic Heart Back Pocket
    const denimLeg = new THREE.Mesh(new THREE.BoxGeometry(0.99, 2.0, 0.99), [
      denimSideMat,
      denimSideMat,
      denimSideMat,
      denimSideMat,
      denimFrontMat, // front distressed jeans + studded belt
      denimBackMat, // back embroidered heart-wing pocket!
    ]);
    denimLeg.position.set(0.505, -2.0, 0);
    denimLeg.castShadow = true;
    denimLeg.receiveShadow = true;
    avatar.add(denimLeg);

    // 4. RIGHT LEG — Authentic Low-Poly Faceted Korblox Deathspeaker Leg
    const korbloxProfile: THREE.Vector2[] = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.41, 0.0),
      new THREE.Vector2(0.42, -0.14),
      new THREE.Vector2(0.32, -0.34),
      new THREE.Vector2(0.18, -0.78),
      new THREE.Vector2(0.11, -0.96),
      new THREE.Vector2(0.19, -1.07),
      new THREE.Vector2(0.11, -1.19),
      new THREE.Vector2(0.28, -1.46),
      new THREE.Vector2(0.18, -1.72),
      new THREE.Vector2(0.04, -1.97),
      new THREE.Vector2(0.0, -2.0),
    ];
    const korbloxGeo = new THREE.LatheGeometry(korbloxProfile, 6);
    const korbloxLeg = new THREE.Mesh(korbloxGeo, korbloxMat);
    korbloxLeg.position.set(-0.5, -1.0, 0);
    korbloxLeg.rotation.y = Math.PI / 6;
    korbloxLeg.castShadow = true;
    korbloxLeg.receiveShadow = true;
    avatar.add(korbloxLeg);

    // 5. DRAPED WHITE PAISLEY BANDANA & CURVED SILVER WAIST CHAIN (Right Hip)
    const bandanaGeo = new THREE.PlaneGeometry(0.62, 1.06, 12, 16);
    const bPos = bandanaGeo.attributes.position;
    for (let i = 0; i < bPos.count; i++) {
      const bx = bPos.getX(i); // -0.31..0.31
      const by = bPos.getY(i); // -0.53..0.53
      const normY = (0.53 - by) / 1.06; // 0 at top hip clip -> 1 at hanging tip
      // Pinch top tightly into belt clip, flare slightly mid, taper diagonally to sharp tip at bottom
      const widthScale =
        normY < 0.15
          ? 0.45 + (normY / 0.15) * 0.55
          : normY > 0.68
            ? Math.max(0.05, 1 - (normY - 0.68) / 0.34)
            : 1.0;
      const foldedX = bx * widthScale;
      const pleatZ =
        Math.sin(bx * 18) * 0.045 * (0.3 + normY * 0.7) +
        Math.sin(normY * Math.PI) * 0.05;
      bPos.setXYZ(i, foldedX, by, pleatZ);
    }
    bandanaGeo.computeVertexNormals();

    const bandanaMesh = new THREE.Mesh(bandanaGeo, bandanaMat);
    bandanaMesh.position.set(-0.78, -1.5, 0.47);
    bandanaMesh.rotation.y = -0.28;
    bandanaMesh.rotation.z = -0.08;
    bandanaMesh.castShadow = true;
    avatar.add(bandanaMesh);

    // Second slight under-fold layer for authentic layered bandana silhouette
    const bandanaBackLayer = new THREE.Mesh(bandanaGeo, bandanaMat);
    bandanaBackLayer.scale.set(0.82, 0.88, 1);
    bandanaBackLayer.position.set(-0.88, -1.44, 0.36);
    bandanaBackLayer.rotation.y = -0.82;
    bandanaBackLayer.rotation.z = -0.14;
    avatar.add(bandanaBackLayer);

    // Metallic silver waist clasp ring + hanging catenary hip chain (visible front & back!)
    const claspRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.075, 0.018, 10, 18),
      silverMat
    );
    claspRing.position.set(-0.96, -0.99, 0.48);
    avatar.add(claspRing);

    const chainCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.96, -1.0, 0.48),
      new THREE.Vector3(-1.08, -1.48, 0.32),
      new THREE.Vector3(-1.12, -1.78, 0.02),
      new THREE.Vector3(-1.08, -1.56, -0.28),
      new THREE.Vector3(-0.96, -1.02, -0.48),
    ]);
    const chainLinks = 20;
    const linkGeo = new THREE.TorusGeometry(0.055, 0.016, 8, 14);
    for (let i = 0; i <= chainLinks; i++) {
      const t = i / chainLinks;
      const pt = chainCurve.getPointAt(t);
      const tan = chainCurve.getTangentAt(t);
      const link = new THREE.Mesh(linkGeo, silverMat);
      link.position.copy(pt);
      link.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tan);
      if (i % 2 === 0) link.rotateY(Math.PI / 2);
      avatar.add(link);
    }

    // 6. CLASSIC ROBLOX BEVELED CYLINDER HEAD (snug on neck, zero gap!)
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 1.56, 0);
    avatar.add(headGroup);

    const headProfile: THREE.Vector2[] = [
      new THREE.Vector2(0.0, -0.58),
      new THREE.Vector2(0.38, -0.58),
      new THREE.Vector2(0.54, -0.52),
      new THREE.Vector2(0.59, -0.38),
      new THREE.Vector2(0.59, 0.38),
      new THREE.Vector2(0.54, 0.52),
      new THREE.Vector2(0.38, 0.58),
      new THREE.Vector2(0.0, 0.58),
    ];
    const headMesh = new THREE.Mesh(
      new THREE.LatheGeometry(headProfile, 32),
      skinMat
    );
    headMesh.castShadow = true;
    headMesh.receiveShadow = true;
    headGroup.add(headMesh);

    // Curved front face decal hugging the Roblox cylinder surface cleanly
    const faceArcGeo = new THREE.CylinderGeometry(
      0.598,
      0.598,
      0.96,
      32,
      1,
      true,
      -0.78,
      1.56
    );
    const faceDecalMesh = new THREE.Mesh(
      faceArcGeo,
      new THREE.MeshBasicMaterial({
        map: faceDecalTex,
        transparent: true,
        depthWrite: false,
      })
    );
    faceDecalMesh.position.y = -0.02;
    headGroup.add(faceDecalMesh);

    // 7. SLEEK CURVED 3D BLACK WAYFARER GLASSES (hugging the curved face cleanly)
    const glassesGroup = new THREE.Group();
    glassesGroup.position.set(0, -0.02, 0.595);
    headGroup.add(glassesGroup);

    const createRoundedLensRim = (side: -1 | 1) => {
      const g = new THREE.Group();
      const shape = new THREE.Shape();
      const rw = 0.22;
      const rh = 0.155;
      const r = 0.055;
      shape.moveTo(-rw + r, -rh);
      shape.lineTo(rw - r, -rh);
      shape.quadraticCurveTo(rw, -rh, rw, -rh + r);
      shape.lineTo(rw, rh - r * 0.6);
      shape.quadraticCurveTo(rw, rh, rw - r * 0.6, rh);
      shape.lineTo(-rw + r * 0.6, rh);
      shape.quadraticCurveTo(-rw, rh, -rw, rh - r * 0.6);
      shape.lineTo(-rw, -rh + r);
      shape.quadraticCurveTo(-rw, -rh, -rw + r, -rh);

      // Inner lens cutout hole
      const hole = new THREE.Path();
      const iw = rw - 0.036;
      const ih = rh - 0.036;
      const ir = 0.038;
      hole.moveTo(-iw + ir, -ih);
      hole.lineTo(iw - ir, -ih);
      hole.quadraticCurveTo(iw, -ih, iw, -ih + ir);
      hole.lineTo(iw, ih - ir * 0.6);
      hole.quadraticCurveTo(iw, ih, iw - ir * 0.6, ih);
      hole.lineTo(-iw + ir * 0.6, ih);
      hole.quadraticCurveTo(-iw, ih, -iw, ih - ir * 0.6);
      hole.lineTo(-iw, -ih + ir);
      hole.quadraticCurveTo(-iw, -ih, -iw + ir, -ih);
      shape.holes.push(hole);

      const frameGeo = new THREE.ExtrudeGeometry(shape, {
        depth: 0.035,
        bevelEnabled: true,
        bevelThickness: 0.008,
        bevelSize: 0.006,
        bevelSegments: 2,
      });
      frameGeo.center();

      const frameMesh = new THREE.Mesh(frameGeo, glassesFrameMat);
      const lensMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(iw * 2, ih * 2),
        glassesLensMat
      );
      g.add(frameMesh, lensMesh);
      g.position.set(side * 0.25, 0, -0.02);
      g.rotation.y = side * 0.24; // hugs cylinder curve!
      return g;
    };

    glassesGroup.add(createRoundedLensRim(-1));
    glassesGroup.add(createRoundedLensRim(1));

    // Sleek bridge & slender temples wrapping back to ears
    const bridge = new THREE.Mesh(
      new THREE.BoxGeometry(0.11, 0.038, 0.038),
      glassesFrameMat
    );
    bridge.position.set(0, 0.075, 0.022);
    glassesGroup.add(bridge);

    const templeGeo = new THREE.BoxGeometry(0.03, 0.038, 0.56);
    const leftTemple = new THREE.Mesh(templeGeo, glassesFrameMat);
    leftTemple.position.set(-0.52, 0.07, -0.34);
    leftTemple.rotation.y = -0.12;
    const rightTemple = new THREE.Mesh(templeGeo, glassesFrameMat);
    rightTemple.position.set(0.52, 0.07, -0.34);
    rightTemple.rotation.y = 0.12;
    glassesGroup.add(leftTemple, rightTemple);

    // 8. SCULPTED FLUFFY MIDDLE-PART HAIR (Front Curtain Bangs + Crown + Feathered Back!)
    const hairGroup = new THREE.Group();
    headGroup.add(hairGroup);

    // Inner base hair dome so there are zero bald gaps between sculpted strands
    const scalpCap = new THREE.Mesh(
      new THREE.SphereGeometry(0.64, 24, 20, 0, Math.PI * 2, 0, Math.PI * 0.62),
      hairInnerMat
    );
    scalpCap.scale.set(1.06, 0.94, 1.05);
    scalpCap.position.set(0, 0.12, -0.03);
    hairGroup.add(scalpCap);

    // Subtle dark center-part seam line at top crown
    const partSeam = new THREE.Mesh(
      new THREE.BoxGeometry(0.035, 0.14, 0.52),
      new THREE.MeshStandardMaterial({ color: 0x5c4f49, roughness: 0.9 })
    );
    partSeam.position.set(0, 0.67, 0.08);
    hairGroup.add(partSeam);

    const addHairLock = (
      pts: [number, number, number][],
      w: number,
      th: number,
      useInner = false
    ) => {
      const geo = createHairLockGeometry(pts, w, th, 14);
      const mesh = new THREE.Mesh(geo, useInner ? hairInnerMat : hairMainMat);
      mesh.castShadow = true;
      hairGroup.add(mesh);
    };

    // Symmetrical Fluffy Crown & Curtain Bangs (Left & Right halves from middle part)
    ([-1, 1] as const).forEach((s) => {
      // Main fluffy upper middle-part curtain arch
      addHairLock(
        [
          [s * 0.04, 0.7, 0.16],
          [s * 0.34, 0.72, 0.38],
          [s * 0.62, 0.46, 0.48],
          [s * 0.68, 0.14, 0.44],
        ],
        0.24,
        0.14
      );
      // Secondary softer front sweeping curtain lock
      addHairLock(
        [
          [s * 0.05, 0.66, 0.24],
          [s * 0.24, 0.58, 0.54],
          [s * 0.46, 0.32, 0.62],
          [s * 0.52, 0.1, 0.58],
        ],
        0.18,
        0.1
      );
      // Delicate wispy forehead bangs hanging cleanly down to top of glasses rim
      addHairLock(
        [
          [s * 0.03, 0.62, 0.36],
          [s * 0.12, 0.44, 0.62],
          [s * 0.18, 0.22, 0.64],
          [s * 0.15, 0.1, 0.62],
        ],
        0.095,
        0.055
      );
      addHairLock(
        [
          [s * 0.14, 0.58, 0.4],
          [s * 0.3, 0.38, 0.6],
          [s * 0.36, 0.14, 0.6],
        ],
        0.11,
        0.06
      );
      // Fluffy outer cheek / temple side volume
      addHairLock(
        [
          [s * 0.12, 0.7, 0.0],
          [s * 0.58, 0.64, 0.14],
          [s * 0.79, 0.3, 0.16],
          [s * 0.74, -0.04, 0.18],
        ],
        0.26,
        0.15
      );
      addHairLock(
        [
          [s * 0.14, 0.68, -0.14],
          [s * 0.62, 0.56, -0.16],
          [s * 0.78, 0.2, -0.18],
          [s * 0.68, -0.16, -0.12],
        ],
        0.24,
        0.14
      );
      // Sideburn lock hugging behind glasses temple
      addHairLock(
        [
          [s * 0.56, 0.3, 0.24],
          [s * 0.64, 0.06, 0.22],
          [s * 0.6, -0.22, 0.18],
        ],
        0.12,
        0.065,
        true
      );
    });

    // Center wispy hairline bang right between the two halves
    addHairLock(
      [
        [0.0, 0.6, 0.38],
        [0.02, 0.38, 0.64],
        [-0.02, 0.13, 0.63],
      ],
      0.075,
      0.045
    );

    // Feathered Layered Back Hair (matching back photo: voluminous crown + pointed nape tips!)
    const backAngles = [-0.95, -0.68, -0.42, -0.18, 0.05, 0.28, 0.55, 0.82];
    backAngles.forEach((ang, idx) => {
      const sinA = Math.sin(ang);
      const cosA = Math.cos(ang);
      const tipDrop = -0.58 - (1 - Math.abs(ang)) * 0.18; // longer feathered V-tips in center back!

      // Outer voluminous back layer
      addHairLock(
        [
          [sinA * 0.18, 0.68, -cosA * 0.14],
          [sinA * 0.64, 0.54, -cosA * 0.58],
          [sinA * 0.74, 0.12, -cosA * 0.74],
          [sinA * 0.62, tipDrop + 0.12, -cosA * 0.64],
        ],
        0.22,
        0.13,
        idx % 2 === 1
      );

      // Lower feathered nape spikes extending over shoulders (just like back photo!)
      addHairLock(
        [
          [sinA * 0.48, 0.18, -cosA * 0.6],
          [sinA * 0.56, -0.18, -cosA * 0.64],
          [sinA * 0.5, tipDrop, -cosA * 0.56],
        ],
        0.14,
        0.075,
        idx % 2 === 0
      );
    });

    // ================= INTERACTIVE 360° DRAG & SMOOTH ANIMATION =================
    let isPointerDown = false;
    let prevX = 0;
    let prevY = 0;
    let currentRotY = targetRotYRef.current;
    let currentRotX = targetRotXRef.current;
    let hoverOffsetX = 0;
    let hoverOffsetY = 0;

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
      hoverOffsetX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.18;
      hoverOffsetY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.08;

      if (!isPointerDown) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;

      targetRotYRef.current += dx * 0.012;
      targetRotXRef.current = Math.max(
        -0.32,
        Math.min(0.35, targetRotXRef.current + dy * 0.006)
      );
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

    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (!isPointerDown && autoSpinRef.current) {
        targetRotYRef.current += 0.0038;
      }

      currentRotY +=
        (targetRotYRef.current + hoverOffsetX - currentRotY) * 0.09;
      currentRotX +=
        (targetRotXRef.current + hoverOffsetY - currentRotX) * 0.09;

      turntable.rotation.y = currentRotY;
      turntable.rotation.x = currentRotX;

      // Subtle authentic Roblox idle breathing (keeps feet firmly planted on ground!)
      headGroup.rotation.y = Math.sin(t * 1.1) * 0.055;
      headGroup.rotation.z = Math.sin(t * 0.85) * 0.018;
      leftArmPivot.rotation.x = Math.sin(t * 1.8) * 0.045;
      rightArmPivot.rotation.x = -Math.sin(t * 1.8) * 0.045;
      leftArmPivot.rotation.z = 0.025 + Math.sin(t * 1.4) * 0.01;
      rightArmPivot.rotation.z = -0.025 - Math.sin(t * 1.4) * 0.01;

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

      torsoFrontTex.dispose();
      torsoBackTex.dispose();
      sleeveTex.dispose();
      denimFrontTex.dispose();
      denimBackTex.dispose();
      faceDecalTex.dispose();
      hairTex.dispose();
      bandanaTex.dispose();
      contactShadowTex.dispose();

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
      {/* Soft architectural studio lighting gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_22%,rgba(244,242,238,0.07),transparent_58%),linear-gradient(180deg,#1a1c22_0%,#121317_70%,#0f1014_100%)]"
      />

      {/* Top HUD bar */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/[0.07] px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#25D366]" />
          <span className="font-mono text-[11px] font-medium tracking-wide text-[#d4d2cd]">
            DEVELOPER AVATAR 3D • R6 STUDIO
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={toggleAutoSpin}
            title={autoSpin ? "Jeda putaran otomatis" : "Aktifkan putaran otomatis"}
            className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-zinc-300 transition hover:bg-white/[0.09] hover:text-white"
          >
            {autoSpin ? (
              <>
                <Pause className="h-3 w-3" />
                Putar
              </>
            ) : (
              <>
                <Play className="h-3 w-3" />
                Putar
              </>
            )}
          </button>
          <button
            type="button"
            onClick={resetCamera}
            title="Reset sudut kamera 3D"
            className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-zinc-300 transition hover:bg-white/[0.09] hover:text-white"
          >
            <RotateCcw className="h-3 w-3" />
            Reset
          </button>
        </div>
      </div>

      {/* WebGL 3D Canvas Container */}
      <div
        ref={mountRef}
        className={`relative h-[400px] w-full select-none sm:h-[445px] ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      />

      {/* Subtle drag hint pill */}
      <div className="pointer-events-none absolute right-4 bottom-[68px] z-10 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#0d0e11]/85 px-3 py-1 font-mono text-[10px] text-zinc-300 backdrop-blur-md">
        <Move3d className="h-3.5 w-3.5 text-[#E5A93C]" />
        Drag 360°
      </div>

      {/* Bottom Interactive View Switcher (Depan / Belakang) */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] bg-[#101114]/92 px-4 py-3">
        <div className="flex rounded-xl border border-white/10 bg-black/40 p-1">
          <button
            type="button"
            onClick={() => jumpToView("front")}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
              activeView === "front" && !autoSpin
                ? "bg-[#F4F2EE] text-[#0C0D10]"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            Tampak Depan
          </button>
          <button
            type="button"
            onClick={() => jumpToView("back")}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
              activeView === "back" && !autoSpin
                ? "bg-[#F4F2EE] text-[#0C0D10]"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            Tampak Belakang
          </button>
        </div>

        <span className="font-mono text-[11px] text-[#E5A93C]">
          Roblox Builder & Web Dev
        </span>
      </div>
    </div>
  );
}
