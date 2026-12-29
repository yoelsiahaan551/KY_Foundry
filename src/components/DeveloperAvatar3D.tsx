"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export type AvatarViewPreset = "front" | "back";

interface DeveloperAvatar3DProps {
  viewPreset: AvatarViewPreset;
  viewTrigger: number;
  autoSpin: boolean;
  resetTrigger: number;
}

type BodyPartKey = "torso" | "rightArm" | "leftArm" | "leftLeg" | "korbloxLeg";

interface ArticulatedRig {
  root: THREE.Group;
  headPivot: THREE.Group;
  rightArmPivot: THREE.Group;
  leftArmPivot: THREE.Group;
  leftLegPivot: THREE.Group;
  korbloxLegPivot: THREE.Group;
  waistPivot: THREE.Group;
}

// Exact Roblox R6 joint coordinates inside Avatar_yoelaseli.glb
const PIVOTS = {
  neck: new THREE.Vector3(0, 1.308, 0.006),
  rightShoulder: new THREE.Vector3(-0.302, 1.18, 0.006),
  leftShoulder: new THREE.Vector3(0.302, 1.18, 0.006),
  leftHip: new THREE.Vector3(0.15, 0.709, 0.006),
  rightHip: new THREE.Vector3(-0.15, 0.709, 0.006),
  waist: new THREE.Vector3(-0.22, 0.71, 0.04),
};

// Base dynamic pose matching the user's reference image
const BASE_POSE = {
  rootRotZ: -0.025,
  rootRotX: 0.04,
  head: { x: 0.04, y: -0.04, z: 0.05 },
  // Right arm (viewer's left): raised forward & outward reaching toward camera
  rightArm: { x: -1.18, y: 0.16, z: -0.44 },
  // Left arm (viewer's right): kicked cleanly outward
  leftArm: { x: 0.08, y: -0.06, z: 0.36 },
  // Left denim leg (viewer's right): swung forward & slightly outward
  leftLeg: { x: -0.34, y: -0.08, z: 0.2 },
  // Korblox right leg (viewer's left): angled subtly back for mid-air stride
  korbloxLeg: { x: 0.22, y: 0.04, z: -0.07 },
  waist: { x: 0.06, y: 0.0, z: -0.06 },
};

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;
  const grad = ctx.createRadialGradient(128, 128, 14, 128, 128, 120);
  grad.addColorStop(0, "rgba(0, 0, 0, 0.65)");
  grad.addColorStop(0.5, "rgba(0, 0, 0, 0.25)");
  grad.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  return new THREE.CanvasTexture(canvas);
}

/**
 * Splits the Mat_Body_Clothing BufferGeometry along the exact zero-seam R6 limb boundaries
 * (X = ±0.300 shoulders, Y = 0.709 waist + disconnected Korblox islands) into 5 clean sub-geometries.
 */
function splitBodyClothingGeometry(
  sourceGeo: THREE.BufferGeometry
): Record<BodyPartKey, THREE.BufferGeometry> {
  const posAttr = sourceGeo.getAttribute("position") as THREE.BufferAttribute;
  const normAttr = sourceGeo.getAttribute("normal") as
    | THREE.BufferAttribute
    | undefined;
  const uvAttr = sourceGeo.getAttribute("uv") as
    | THREE.BufferAttribute
    | undefined;
  const indexAttr = sourceGeo.getIndex();

  const triCount = indexAttr ? indexAttr.count / 3 : posAttr.count / 3;
  const getIdx = (k: number) => (indexAttr ? indexAttr.getX(k) : k);

  // Connected-component clustering by quantized vertex position to cleanly identify Korblox islands
  const keyMap = new Map<string, number>();
  const vertGroup = new Int32Array(posAttr.count);
  for (let i = 0; i < posAttr.count; i++) {
    const k = `${Math.round(posAttr.getX(i) * 500)},${Math.round(
      posAttr.getY(i) * 500
    )},${Math.round(posAttr.getZ(i) * 500)}`;
    let id = keyMap.get(k);
    if (id === undefined) {
      id = keyMap.size;
      keyMap.set(k, id);
    }
    vertGroup[i] = id;
  }

  const parent = new Int32Array(keyMap.size);
  for (let i = 0; i < parent.length; i++) parent[i] = i;
  const find = (x: number): number => {
    let r = x;
    while (parent[r] !== r) r = parent[r];
    let cur = x;
    while (parent[cur] !== r) {
      const next = parent[cur];
      parent[cur] = r;
      cur = next;
    }
    return r;
  };
  const unite = (a: number, b: number) => {
    const ra = find(a);
    const rb = find(b);
    if (ra !== rb) parent[ra] = rb;
  };

  for (let t = 0; t < triCount; t++) {
    const a = vertGroup[getIdx(t * 3)];
    const b = vertGroup[getIdx(t * 3 + 1)];
    const c = vertGroup[getIdx(t * 3 + 2)];
    unite(a, b);
    unite(b, c);
  }

  // Compute bounding box per connected island
  const islandBounds = new Map<
    number,
    { maxX: number; minX: number; maxY: number; minY: number; tris: number }
  >();
  for (let t = 0; t < triCount; t++) {
    const root = find(vertGroup[getIdx(t * 3)]);
    let box = islandBounds.get(root);
    if (!box) {
      box = { maxX: -99, minX: 99, maxY: -99, minY: 99, tris: 0 };
      islandBounds.set(root, box);
    }
    box.tris++;
    for (let k = 0; k < 3; k++) {
      const vi = getIdx(t * 3 + k);
      const x = posAttr.getX(vi);
      const y = posAttr.getY(vi);
      if (x < box.minX) box.minX = x;
      if (x > box.maxX) box.maxX = x;
      if (y < box.minY) box.minY = y;
      if (y > box.maxY) box.maxY = y;
    }
  }

  const korbloxIslands = new Set<number>();
  islandBounds.forEach((box, root) => {
    if (box.maxX < -0.02 && box.maxY < 0.85 && box.tris >= 10) {
      korbloxIslands.add(root);
    }
  });

  const buckets: Record<
    BodyPartKey,
    { pos: number[]; norm: number[]; uv: number[] }
  > = {
    torso: { pos: [], norm: [], uv: [] },
    rightArm: { pos: [], norm: [], uv: [] },
    leftArm: { pos: [], norm: [], uv: [] },
    leftLeg: { pos: [], norm: [], uv: [] },
    korbloxLeg: { pos: [], norm: [], uv: [] },
  };

  const vA = new THREE.Vector3();
  const vB = new THREE.Vector3();
  const vC = new THREE.Vector3();
  const e1 = new THREE.Vector3();
  const e2 = new THREE.Vector3();
  const triNorm = new THREE.Vector3();

  for (let t = 0; t < triCount; t++) {
    const i0 = getIdx(t * 3);
    const i1 = getIdx(t * 3 + 1);
    const i2 = getIdx(t * 3 + 2);

    vA.fromBufferAttribute(posAttr, i0);
    vB.fromBufferAttribute(posAttr, i1);
    vC.fromBufferAttribute(posAttr, i2);

    const cx = (vA.x + vB.x + vC.x) / 3;
    const cy = (vA.y + vB.y + vC.y) / 3;

    e1.subVectors(vB, vA);
    e2.subVectors(vC, vA);
    triNorm.crossVectors(e1, e2).normalize();

    const root = find(vertGroup[i0]);
    let part: BodyPartKey;

    if (korbloxIslands.has(root)) {
      part = "korbloxLeg";
    } else if (cx < -0.3) {
      part = "rightArm";
    } else if (cx > 0.3) {
      part = "leftArm";
    } else if (
      cy < 0.707 ||
      (Math.abs(cy - 0.709) < 0.004 && triNorm.y > 0.5)
    ) {
      part = cx >= -0.005 ? "leftLeg" : "korbloxLeg";
    } else {
      part = "torso";
    }

    const bucket = buckets[part];
    const indices = [i0, i1, i2];
    for (const vi of indices) {
      bucket.pos.push(posAttr.getX(vi), posAttr.getY(vi), posAttr.getZ(vi));
      if (normAttr) {
        bucket.norm.push(
          normAttr.getX(vi),
          normAttr.getY(vi),
          normAttr.getZ(vi)
        );
      }
      if (uvAttr) {
        bucket.uv.push(uvAttr.getX(vi), uvAttr.getY(vi));
      }
    }
  }

  const result = {} as Record<BodyPartKey, THREE.BufferGeometry>;
  (Object.keys(buckets) as BodyPartKey[]).forEach((key) => {
    const b = buckets[key];
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(b.pos, 3));
    if (b.norm.length > 0) {
      geo.setAttribute("normal", new THREE.Float32BufferAttribute(b.norm, 3));
    } else {
      geo.computeVertexNormals();
    }
    if (b.uv.length > 0) {
      geo.setAttribute("uv", new THREE.Float32BufferAttribute(b.uv, 2));
    }
    result[key] = geo;
  });

  return result;
}

/**
 * Builds an articulated hierarchical rig from Avatar_yoelaseli.glb with clean joint pivots.
 */
function buildArticulatedAvatarRig(
  gltfScene: THREE.Group,
  maxAniso: number
): ArticulatedRig {
  const root = new THREE.Group();

  const headPivot = new THREE.Group();
  headPivot.position.copy(PIVOTS.neck);

  const rightArmPivot = new THREE.Group();
  rightArmPivot.position.copy(PIVOTS.rightShoulder);

  const leftArmPivot = new THREE.Group();
  leftArmPivot.position.copy(PIVOTS.leftShoulder);

  const leftLegPivot = new THREE.Group();
  leftLegPivot.position.copy(PIVOTS.leftHip);

  const korbloxLegPivot = new THREE.Group();
  korbloxLegPivot.position.copy(PIVOTS.rightHip);

  const waistPivot = new THREE.Group();
  waistPivot.position.copy(PIVOTS.waist);

  root.add(
    headPivot,
    rightArmPivot,
    leftArmPivot,
    leftLegPivot,
    korbloxLegPivot,
    waistPivot
  );

  const configureMaterial = (mat: THREE.Material) => {
    if (mat instanceof THREE.MeshStandardMaterial) {
      if (mat.map) {
        mat.map.anisotropy = maxAniso;
        mat.map.needsUpdate = true;
      }
      mat.needsUpdate = true;
    }
  };

  gltfScene.updateMatrixWorld(true);

  gltfScene.traverse((child) => {
    if (!(child instanceof THREE.Mesh)) return;

    const mat = Array.isArray(child.material)
      ? child.material[0]
      : child.material;
    configureMaterial(mat);
    const matName = mat.name || "";

    // Clone geometry baked into root world space
    const bakedGeo = child.geometry.clone();
    bakedGeo.applyMatrix4(child.matrixWorld);

    if (matName === "Mat_Body_Clothing") {
      const parts = splitBodyClothingGeometry(bakedGeo);
      bakedGeo.dispose();

      // Torso stays in root coordinates
      const torsoMesh = new THREE.Mesh(parts.torso, mat);
      torsoMesh.castShadow = true;
      torsoMesh.receiveShadow = true;
      root.add(torsoMesh);

      const attachPart = (
        geo: THREE.BufferGeometry,
        pivotGroup: THREE.Group,
        pivotPos: THREE.Vector3
      ) => {
        geo.translate(-pivotPos.x, -pivotPos.y, -pivotPos.z);
        const mesh = new THREE.Mesh(geo, mat);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        pivotGroup.add(mesh);
      };

      attachPart(parts.rightArm, rightArmPivot, PIVOTS.rightShoulder);
      attachPart(parts.leftArm, leftArmPivot, PIVOTS.leftShoulder);
      attachPart(parts.leftLeg, leftLegPivot, PIVOTS.leftHip);
      attachPart(parts.korbloxLeg, korbloxLegPivot, PIVOTS.rightHip);
    } else if (
      matName === "Mat_Hair_AshBlonde" ||
      matName === "Mat_Glasses_Black" ||
      matName === "Mat_Head_Face"
    ) {
      bakedGeo.translate(-PIVOTS.neck.x, -PIVOTS.neck.y, -PIVOTS.neck.z);
      const mesh = new THREE.Mesh(bakedGeo, mat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      headPivot.add(mesh);
    } else if (matName === "Mat_Waist_BandanaChain") {
      bakedGeo.translate(-PIVOTS.waist.x, -PIVOTS.waist.y, -PIVOTS.waist.z);
      const mesh = new THREE.Mesh(bakedGeo, mat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      waistPivot.add(mesh);
    } else {
      const mesh = new THREE.Mesh(bakedGeo, mat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      root.add(mesh);
    }
  });

  // Apply initial dynamic pose matching the reference image
  root.rotation.set(BASE_POSE.rootRotX, 0, BASE_POSE.rootRotZ);
  headPivot.rotation.set(BASE_POSE.head.x, BASE_POSE.head.y, BASE_POSE.head.z);
  rightArmPivot.rotation.set(
    BASE_POSE.rightArm.x,
    BASE_POSE.rightArm.y,
    BASE_POSE.rightArm.z
  );
  leftArmPivot.rotation.set(
    BASE_POSE.leftArm.x,
    BASE_POSE.leftArm.y,
    BASE_POSE.leftArm.z
  );
  leftLegPivot.rotation.set(
    BASE_POSE.leftLeg.x,
    BASE_POSE.leftLeg.y,
    BASE_POSE.leftLeg.z
  );
  korbloxLegPivot.rotation.set(
    BASE_POSE.korbloxLeg.x,
    BASE_POSE.korbloxLeg.y,
    BASE_POSE.korbloxLeg.z
  );
  waistPivot.rotation.set(
    BASE_POSE.waist.x,
    BASE_POSE.waist.y,
    BASE_POSE.waist.z
  );

  return {
    root,
    headPivot,
    rightArmPivot,
    leftArmPivot,
    leftLegPivot,
    korbloxLegPivot,
    waistPivot,
  };
}

export function DeveloperAvatar3D({
  viewPreset,
  viewTrigger,
  autoSpin,
  resetTrigger,
}: DeveloperAvatar3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const targetRotYRef = useRef(-0.1);
  const targetRotXRef = useRef(0.03);
  const autoSpinRef = useRef(autoSpin);

  const [isDragging, setIsDragging] = useState(false);
  const [loadProgress, setLoadProgress] = useState<number>(0);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    autoSpinRef.current = autoSpin;
  }, [autoSpin]);

  useEffect(() => {
    if (viewTrigger === 0) return;
    targetRotXRef.current = 0.03;
    targetRotYRef.current = viewPreset === "front" ? -0.06 : Math.PI - 0.06;
  }, [viewPreset, viewTrigger]);

  useEffect(() => {
    if (resetTrigger === 0) return;
    targetRotYRef.current = -0.1;
    targetRotXRef.current = 0.03;
  }, [resetTrigger]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let isDisposed = false;
    const width = container.clientWidth || 520;
    const height = container.clientHeight || 480;

    // Scene & Camera — generous framing for outstretched waving arm & dynamic legs
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(29, width / height, 0.1, 100);
    camera.position.set(0, 0.35, 11.4);
    camera.lookAt(0, -0.05, 0);

    // Frameless transparent WebGL Renderer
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
    renderer.toneMappingExposure = 0.8;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // Subtle Studio IBL Environment
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.26;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Moody Dark-Studio 3-Point Lighting
    const hemiLight = new THREE.HemisphereLight(0xf3eee6, 0x101218, 0.3);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff5e6, 0.95);
    keyLight.position.set(4.2, 6.8, 5.2);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xbcc8dc, 0.22);
    fillLight.position.set(-5.5, 2.5, 4);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xe8b85c, 0.62);
    rimLight.position.set(-2.2, 4.8, -6.5);
    scene.add(rimLight);

    // Root turntable
    const turntable = new THREE.Group();
    scene.add(turntable);

    const FLOOR_Y = -2.42;

    // Grounded soft floating shadow underneath the hovering pose
    const contactShadowTex = createContactShadowTexture();
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(4.0, 4.0),
      new THREE.MeshBasicMaterial({
        map: contactShadowTex,
        transparent: true,
        depthWrite: false,
      })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = FLOOR_Y;
    turntable.add(shadowPlane);

    const floorRing = new THREE.Mesh(
      new THREE.RingGeometry(1.78, 1.825, 72),
      new THREE.MeshBasicMaterial({
        color: 0xe5a93c,
        transparent: true,
        opacity: 0.4,
        side: THREE.DoubleSide,
      })
    );
    floorRing.rotation.x = -Math.PI / 2;
    floorRing.position.y = FLOOR_Y + 0.006;
    turntable.add(floorRing);

    const outerSubtleRing = new THREE.Mesh(
      new THREE.RingGeometry(2.18, 2.2, 72),
      new THREE.MeshBasicMaterial({
        color: 0xf4f2ee,
        transparent: true,
        opacity: 0.1,
        side: THREE.DoubleSide,
      })
    );
    outerSubtleRing.rotation.x = -Math.PI / 2;
    outerSubtleRing.position.y = FLOOR_Y + 0.004;
    turntable.add(outerSubtleRing);

    const modelWrapper = new THREE.Group();
    turntable.add(modelWrapper);

    let rig: ArticulatedRig | null = null;
    let baseFloatY = 0;

    // Load User's Exact Original Avatar GLB & articulate it into the dynamic pose
    const loader = new GLTFLoader();
    loader.load(
      "/models/avatar-yoel.glb",
      (gltf) => {
        if (isDisposed) return;

        const builtRig = buildArticulatedAvatarRig(
          gltf.scene,
          renderer.capabilities.getMaxAnisotropy()
        );

        // Normalize uniform scale & hover cleanly slightly above the studio ring
        const box = new THREE.Box3().setFromObject(builtRig.root);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());
        const targetHeight = 4.45;
        const scale = targetHeight / Math.max(size.y, 0.001);

        builtRig.root.scale.setScalar(scale);
        builtRig.root.position.set(
          -center.x * scale,
          FLOOR_Y + 0.24 - box.min.y * scale,
          -center.z * scale
        );

        modelWrapper.add(builtRig.root);
        rig = builtRig;
        baseFloatY = 0;
        setLoadProgress(100);
      },
      (progress) => {
        if (isDisposed) return;
        if (progress.total > 0) {
          setLoadProgress(
            Math.min(99, Math.round((progress.loaded / progress.total) * 100))
          );
        }
      },
      () => {
        if (isDisposed) return;
        setLoadError("Gagal memuat model 3D avatar.");
      }
    );

    // Interactive 360° Drag & Gentle Hover Parallax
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
      hoverOffsetX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.16;
      hoverOffsetY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.07;

      if (!isPointerDown) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;

      targetRotYRef.current += dx * 0.012;
      targetRotXRef.current = Math.max(
        -0.3,
        Math.min(0.32, targetRotXRef.current + dy * 0.0055)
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
        targetRotYRef.current += 0.0036;
      }

      currentRotY +=
        (targetRotYRef.current + hoverOffsetX - currentRotY) * 0.09;
      currentRotX +=
        (targetRotXRef.current + hoverOffsetY - currentRotX) * 0.09;

      turntable.rotation.y = currentRotY;
      turntable.rotation.x = currentRotX;

      // Living floating pose animation (gentle hover + subtle wave + buoyant legs!)
      const floatWave = Math.sin(t * 1.9);
      modelWrapper.position.y = baseFloatY + floatWave * 0.08;
      shadowPlane.scale.setScalar(1 - floatWave * 0.045);

      if (rig) {
        rig.headPivot.rotation.z =
          BASE_POSE.head.z + Math.sin(t * 1.35) * 0.035;
        rig.headPivot.rotation.y =
          BASE_POSE.head.y + Math.sin(t * 0.95) * 0.05;

        // Playful subtle wave on raised right arm
        rig.rightArmPivot.rotation.x =
          BASE_POSE.rightArm.x + Math.sin(t * 2.2) * 0.07;
        rig.rightArmPivot.rotation.z =
          BASE_POSE.rightArm.z + Math.cos(t * 2.2) * 0.05;

        // Counter-balance sway on left arm
        rig.leftArmPivot.rotation.z =
          BASE_POSE.leftArm.z + Math.sin(t * 1.9) * 0.045;
        rig.leftArmPivot.rotation.x =
          BASE_POSE.leftArm.x - Math.sin(t * 1.9) * 0.04;

        // Buoyant floating leg drift
        rig.leftLegPivot.rotation.x =
          BASE_POSE.leftLeg.x + Math.sin(t * 1.9 + 0.6) * 0.05;
        rig.korbloxLegPivot.rotation.x =
          BASE_POSE.korbloxLeg.x - Math.sin(t * 1.9 + 0.6) * 0.05;

        // Subtle cloth sway on hip bandana & chain
        rig.waistPivot.rotation.z =
          BASE_POSE.waist.z + Math.sin(t * 2.1 + 1.0) * 0.035;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      isDisposed = true;
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      domEl.removeEventListener("pointerdown", onPointerDown);
      domEl.removeEventListener("pointermove", onPointerMove);
      domEl.removeEventListener("pointerup", onPointerUp);
      domEl.removeEventListener("pointercancel", onPointerUp);
      domEl.removeEventListener("pointerleave", onPointerLeave);

      contactShadowTex.dispose();
      envTarget.dispose();

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          const mats = Array.isArray(obj.material)
            ? obj.material
            : [obj.material];
          mats.forEach((m) => {
            if (m instanceof THREE.MeshStandardMaterial) {
              m.map?.dispose();
              m.normalMap?.dispose();
              m.roughnessMap?.dispose();
              m.metalnessMap?.dispose();
            }
            m.dispose();
          });
        }
      });

      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative h-full w-full">
      <div
        ref={mountRef}
        className={`h-full w-full select-none ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      />

      {loadProgress < 100 && !loadError && (
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <div className="h-9 w-9 animate-spin rounded-full border-2 border-[#2c2f38] border-t-[#E5A93C]" />
          <p className="mt-3 font-mono text-xs text-zinc-400">
            Memuat Avatar 3D... {loadProgress}%
          </p>
        </div>
      )}

      {loadError && (
        <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
          <p className="font-mono text-xs text-zinc-400">{loadError}</p>
        </div>
      )}
    </div>
  );
}
