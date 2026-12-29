"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { Move3d, Pause, Play, RotateCcw } from "lucide-react";

type ViewPreset = "front" | "back";

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;
  const grad = ctx.createRadialGradient(128, 128, 14, 128, 128, 120);
  grad.addColorStop(0, "rgba(0, 0, 0, 0.65)");
  grad.addColorStop(0.55, "rgba(0, 0, 0, 0.28)");
  grad.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  return new THREE.CanvasTexture(canvas);
}

export function DeveloperAvatar3D() {
  const mountRef = useRef<HTMLDivElement>(null);
  const targetRotYRef = useRef(-0.18);
  const targetRotXRef = useRef(0.05);
  const autoSpinRef = useRef(true);

  const [activeView, setActiveView] = useState<ViewPreset>("front");
  const [autoSpin, setAutoSpin] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [loadProgress, setLoadProgress] = useState<number>(0);
  const [loadError, setLoadError] = useState<string | null>(null);

  const jumpToView = (view: ViewPreset) => {
    setActiveView(view);
    setAutoSpin(false);
    autoSpinRef.current = false;
    targetRotXRef.current = 0.04;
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

    let isDisposed = false;
    const width = container.clientWidth || 480;
    const height = container.clientHeight || 445;

    // Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, width / height, 0.1, 100);
    camera.position.set(0, 0.45, 9.6);
    camera.lookAt(0, -0.05, 0);

    // WebGL Renderer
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
    renderer.toneMappingExposure = 1.05;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // Soft Studio IBL Environment (RoomEnvironment makes PBR glasses, flannel, hair & chain pop naturally)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.65;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Clean 3-Point Studio Lighting
    const hemiLight = new THREE.HemisphereLight(0xfaf7f2, 0x24262e, 0.75);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff9f0, 1.45);
    keyLight.position.set(4.5, 7, 6.5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xd9e2f0, 0.55);
    fillLight.position.set(-5.5, 2.5, 4);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xf2ce8a, 0.85);
    rimLight.position.set(-2, 4.5, -6.5);
    scene.add(rimLight);

    // Subtle matte architectural studio backdrop blocks
    const bgBlockMat = new THREE.MeshStandardMaterial({
      color: 0x1c1e25,
      roughness: 0.92,
      metalness: 0.04,
    });
    [
      { pos: [-3.9, -0.9, -4.4], size: [1.6, 3.4, 1.6] },
      { pos: [-2.2, -1.4, -5.0], size: [1.9, 2.5, 1.6] },
      { pos: [2.2, -0.8, -4.8], size: [1.9, 3.8, 1.8] },
      { pos: [4.0, -1.3, -4.2], size: [1.6, 2.7, 1.6] },
    ].forEach((b) => {
      const m = new THREE.Mesh(
        new THREE.BoxGeometry(b.size[0], b.size[1], b.size[2]),
        bgBlockMat
      );
      m.position.set(b.pos[0], b.pos[1], b.pos[2]);
      scene.add(m);
    });

    // Root turntable
    const turntable = new THREE.Group();
    scene.add(turntable);

    const FLOOR_Y = -2.18;

    // Grounded soft contact shadow
    const contactShadowTex = createContactShadowTexture();
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(3.8, 3.8),
      new THREE.MeshBasicMaterial({
        map: contactShadowTex,
        transparent: true,
        depthWrite: false,
      })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = FLOOR_Y;
    turntable.add(shadowPlane);

    // Clean subtle studio turntable ring
    const floorRing = new THREE.Mesh(
      new THREE.RingGeometry(1.65, 1.71, 64),
      new THREE.MeshBasicMaterial({
        color: 0xe5a93c,
        transparent: true,
        opacity: 0.34,
        side: THREE.DoubleSide,
      })
    );
    floorRing.rotation.x = -Math.PI / 2;
    floorRing.position.y = FLOOR_Y + 0.005;
    turntable.add(floorRing);

    // Container for the loaded GLB model
    const modelWrapper = new THREE.Group();
    turntable.add(modelWrapper);

    // Load User's Exact Avatar GLB
    const loader = new GLTFLoader();
    loader.load(
      "/models/avatar-yoel.glb",
      (gltf) => {
        if (isDisposed) return;

        const model = gltf.scene;

        // Enable crisp shadows & refine PBR texture anisotropy on all meshes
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

        // Auto-normalize size & ground bottom cleanly onto FLOOR_Y
        const box = new THREE.Box3().setFromObject(model);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());
        const maxDim = Math.max(size.y, size.x, size.z, 0.001);
        const targetHeight = 4.35;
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

    // Interactive 360° Drag & Subtle Hover Parallax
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
        -0.35,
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
        targetRotYRef.current += 0.004;
      }

      currentRotY +=
        (targetRotYRef.current + hoverOffsetX - currentRotY) * 0.09;
      currentRotX +=
        (targetRotXRef.current + hoverOffsetY - currentRotX) * 0.09;

      turntable.rotation.y = currentRotY;
      turntable.rotation.x = currentRotX;

      // Subtle living levitation / breathing shimmer
      modelWrapper.position.y = Math.sin(t * 1.8) * 0.035;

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
    <div className="relative overflow-hidden rounded-[2rem] border border-[#26282e] bg-[#141519] shadow-[0_30px_90px_rgba(0,0,0,0.65)]">
      {/* Clean studio backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(244,242,238,0.08),transparent_58%),linear-gradient(180deg,#1a1c22_0%,#121317_70%,#0f1014_100%)]"
      />

      {/* Top HUD bar */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/[0.07] px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#25D366]" />
          <span className="font-mono text-[11px] font-medium tracking-wide text-[#d4d2cd]">
            DEVELOPER AVATAR 3D • ORIGINAL GLB
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={toggleAutoSpin}
            title={
              autoSpin ? "Jeda putaran otomatis" : "Aktifkan putaran otomatis"
            }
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
      <div className="relative h-[400px] w-full sm:h-[445px]">
        <div
          ref={mountRef}
          className={`h-full w-full select-none ${
            isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
        />

        {/* Smooth loading overlay while GLB loads */}
        {loadProgress < 100 && !loadError && (
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center bg-[#141519]/80 backdrop-blur-sm">
            <div className="h-9 w-9 animate-spin rounded-full border-2 border-[#2c2f38] border-t-[#E5A93C]" />
            <p className="mt-3 font-mono text-xs text-zinc-300">
              Memuat Avatar 3D... {loadProgress}%
            </p>
          </div>
        )}

        {loadError && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#141519]/90 p-6 text-center">
            <p className="font-mono text-xs text-zinc-400">{loadError}</p>
          </div>
        )}
      </div>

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
