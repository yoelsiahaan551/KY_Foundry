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

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;
  const grad = ctx.createRadialGradient(128, 128, 14, 128, 128, 120);
  grad.addColorStop(0, "rgba(0, 0, 0, 0.72)");
  grad.addColorStop(0.5, "rgba(0, 0, 0, 0.3)");
  grad.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  return new THREE.CanvasTexture(canvas);
}

export function DeveloperAvatar3D({
  viewPreset,
  viewTrigger,
  autoSpin,
  resetTrigger,
}: DeveloperAvatar3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const targetRotYRef = useRef(-0.12);
  const targetRotXRef = useRef(0.04);
  const autoSpinRef = useRef(autoSpin);

  const [isDragging, setIsDragging] = useState(false);
  const [loadProgress, setLoadProgress] = useState<number>(0);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    autoSpinRef.current = autoSpin;
  }, [autoSpin]);

  useEffect(() => {
    if (viewTrigger === 0) return;
    targetRotXRef.current = 0.04;
    targetRotYRef.current = viewPreset === "front" ? -0.08 : Math.PI - 0.08;
  }, [viewPreset, viewTrigger]);

  useEffect(() => {
    if (resetTrigger === 0) return;
    targetRotYRef.current = -0.12;
    targetRotXRef.current = 0.04;
  }, [resetTrigger]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let isDisposed = false;
    const width = container.clientWidth || 520;
    const height = container.clientHeight || 560;

    // Scene & Camera — tall portrait framing for centerpiece hero avatar
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(28, width / height, 0.1, 100);
    camera.position.set(0, 0.35, 10.6);
    camera.lookAt(0, -0.08, 0);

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

    // Subtle Studio IBL Environment (gentle specular reflections without washing out dark fabrics)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.26;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Moody Dark-Studio 3-Point Lighting (preserves rich black denim & deep flannel contrast)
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

    const FLOOR_Y = -2.35;

    // Grounded soft contact shadow
    const contactShadowTex = createContactShadowTexture();
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(4.2, 4.2),
      new THREE.MeshBasicMaterial({
        map: contactShadowTex,
        transparent: true,
        depthWrite: false,
      })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = FLOOR_Y;
    turntable.add(shadowPlane);

    // Minimal editorial studio floor ring (outer hairline + subtle inner ring)
    const floorRing = new THREE.Mesh(
      new THREE.RingGeometry(1.78, 1.825, 72),
      new THREE.MeshBasicMaterial({
        color: 0xe5a93c,
        transparent: true,
        opacity: 0.42,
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

    // Load User's Exact Original Avatar GLB
    const loader = new GLTFLoader();
    loader.load(
      "/models/avatar-yoel.glb",
      (gltf) => {
        if (isDisposed) return;

        const model = gltf.scene;
        const maxAniso = renderer.capabilities.getMaxAnisotropy();
        model.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            child.castShadow = true;
            child.receiveShadow = true;
            const mats = Array.isArray(child.material)
              ? child.material
              : [child.material];
            mats.forEach((mat) => {
              if (mat instanceof THREE.MeshStandardMaterial) {
                if (mat.map) {
                  mat.map.anisotropy = maxAniso;
                  mat.map.needsUpdate = true;
                }
                mat.needsUpdate = true;
              }
            });
          }
        });

        const box = new THREE.Box3().setFromObject(model);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());
        const maxDim = Math.max(size.y, size.x, size.z, 0.001);
        const targetHeight = 4.65;
        const scale = targetHeight / maxDim;

        model.scale.setScalar(scale);
        model.position.set(
          -center.x * scale,
          FLOOR_Y - box.min.y * scale,
          -center.z * scale
        );

        modelWrapper.add(model);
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

      modelWrapper.position.y = Math.sin(t * 1.75) * 0.04;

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
