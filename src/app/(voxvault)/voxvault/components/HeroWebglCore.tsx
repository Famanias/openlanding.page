"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface HeroWebglCoreProps {
  heroRef: React.RefObject<HTMLElement | null>;
  scrollVelRef: React.RefObject<number>;
}

export function HeroWebglCore({ heroRef, scrollVelRef }: HeroWebglCoreProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const heroEl = heroRef.current;
    if (!canvas || !heroEl) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0, 8.6);

    const group = new THREE.Group();
    scene.add(group);

    scene.add(new THREE.AmbientLight(0x94a3b8, 0.45));
    const keyLight = new THREE.PointLight(0x34d399, 5.4, 26);
    keyLight.position.set(3.2, 2.4, 5.2);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x1e3b2f, 6.2, 24);
    rimLight.position.set(-3.8, -2.2, 4.4);
    scene.add(rimLight);

    const coreGeo = new THREE.IcosahedronGeometry(1.42, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x080f0d,
      metalness: 0.92,
      roughness: 0.22,
      flatShading: true,
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    group.add(core);

    const cageGeo = new THREE.IcosahedronGeometry(1.54, 1);
    const cageMat = new THREE.MeshBasicMaterial({
      color: 0x34d399,
      wireframe: true,
      transparent: true,
      opacity: 0.3,
    });
    const cage = new THREE.Mesh(cageGeo, cageMat);
    group.add(cage);

    const r1Geo = new THREE.TorusGeometry(2.14, 0.028, 16, 120);
    const r1Mat = new THREE.MeshStandardMaterial({
      color: 0x1e3b2f,
      emissive: 0x10b981,
      emissiveIntensity: 0.55,
      metalness: 0.92,
      roughness: 0.16,
    });
    const r1 = new THREE.Mesh(r1Geo, r1Mat);
    r1.rotation.x = Math.PI * 0.38;
    group.add(r1);

    const r2Geo = new THREE.TorusGeometry(2.6, 0.015, 12, 120);
    const r2Mat = new THREE.MeshBasicMaterial({
      color: 0x34d399,
      transparent: true,
      opacity: 0.42,
    });
    const r2 = new THREE.Mesh(r2Geo, r2Mat);
    r2.rotation.y = Math.PI * 0.42;
    r2.rotation.x = -Math.PI * 0.22;
    group.add(r2);

    const count = 240;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const rad = 2.8 + Math.random() * 5.2;
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = rad * Math.sin(ph) * Math.cos(th);
      pos[i * 3 + 1] = rad * Math.sin(ph) * Math.sin(th);
      pos[i * 3 + 2] = rad * Math.cos(ph);
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0x34d399,
      size: 0.038,
      transparent: true,
      opacity: 0.62,
    });
    const pts = new THREE.Points(pGeo, pMat);
    scene.add(pts);

    let mx = 0;
    let my = 0;
    let tx = 0;
    let ty = 0;

    const onPointerMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const resize3d = () => {
      const w = heroEl.clientWidth || window.innerWidth;
      const h = heroEl.clientHeight || window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      group.position.set(0, w > 980 ? -1.28 : -1.36, 0);
      group.scale.setScalar(w > 980 ? 0.88 : 0.66);
    };
    resize3d();
    window.addEventListener("resize", resize3d);

    const timer = new THREE.Timer();
    timer.connect(document);
    let rafId = 0;

    const render3d = (timestamp?: number) => {
      rafId = requestAnimationFrame(render3d);
      timer.update(timestamp);
      const t = timer.getElapsed();
      mx += (tx - mx) * 0.05;
      my += (ty - my) * 0.05;

      const heroRect = heroEl.getBoundingClientRect();
      const p = Math.min(Math.max(-heroRect.top / Math.max(heroRect.height, 1), 0), 1);
      const vBoost = Math.min(Math.abs(scrollVelRef.current ?? 0) * 0.014, 0.32);

      core.rotation.y = t * 0.28 + mx * 0.65 + p * 2.1;
      core.rotation.x = t * 0.16 + my * 0.45;
      cage.rotation.copy(core.rotation);
      cage.scale.setScalar(1 + Math.sin(t * 2.2) * 0.025 + vBoost * 0.06);

      r1.rotation.z = t * 0.55 + vBoost;
      r2.rotation.z = -t * 0.4 - vBoost;
      pts.rotation.y = t * 0.045 + mx * 0.15;
      camera.position.z = 8.6 - p * 1.9;

      renderer.render(scene, camera);
    };
    render3d();

    return () => {
      cancelAnimationFrame(rafId);
      timer.dispose();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", resize3d);
      coreGeo.dispose();
      coreMat.dispose();
      cageGeo.dispose();
      cageMat.dispose();
      r1Geo.dispose();
      r1Mat.dispose();
      r2Geo.dispose();
      r2Mat.dispose();
      pGeo.dispose();
      pMat.dispose();
      renderer.dispose();
    };
  }, [heroRef, scrollVelRef]);

  return <canvas ref={canvasRef} className="vv-hero-webgl" aria-hidden="true" />;
}
