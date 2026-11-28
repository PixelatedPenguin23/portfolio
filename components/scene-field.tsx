"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function SceneField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch (error) {
      console.error("WebGL scene could not be initialized.", error);
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 80);
    camera.position.z = 10;

    const sculpture = new THREE.Group();
    scene.add(sculpture);

    const coreGeometry = new THREE.IcosahedronGeometry(2.12, 4);
    const coreMaterial = new THREE.MeshBasicMaterial({
      color: 0xf45c37,
      wireframe: true,
      transparent: true,
      opacity: 0.68,
    });
    const core = new THREE.Mesh(coreGeometry, coreMaterial);
    sculpture.add(core);

    const innerMaterial = new THREE.MeshStandardMaterial({
      color: 0x321811,
      emissive: 0x611c0a,
      emissiveIntensity: 0.65,
      roughness: 0.24,
      metalness: 0.72,
      flatShading: true,
    });
    const inner = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.48, 2),
      innerMaterial,
    );
    sculpture.add(inner);

    const rings: THREE.Mesh[] = [];
    const ringMaterials: THREE.MeshBasicMaterial[] = [];
    for (let index = 0; index < 3; index += 1) {
      const material = new THREE.MeshBasicMaterial({
        color: index === 1 ? 0xf45c37 : 0xe9e5d7,
        transparent: true,
        opacity: index === 1 ? 0.62 : 0.24,
      });
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(2.65 + index * 0.34, 0.009, 8, 180),
        material,
      );
      ring.rotation.set(index * 0.8, index * 0.46, index * 0.28);
      rings.push(ring);
      ringMaterials.push(material);
      sculpture.add(ring);
    }

    const particleCount = 360;
    const positions = new Float32Array(particleCount * 3);
    for (let index = 0; index < particleCount; index += 1) {
      const stride = index * 3;
      const theta = index * 2.39996;
      const y = 1 - (index / (particleCount - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const distance = 3.2 + ((index * 37) % 120) / 100;
      positions[stride] = Math.cos(theta) * radius * distance;
      positions[stride + 1] = y * distance;
      positions[stride + 2] = Math.sin(theta) * radius * distance;
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3),
    );
    const particles = new THREE.Points(
      particleGeometry,
      new THREE.PointsMaterial({
        color: 0xf3b5a3,
        size: 0.022,
        transparent: true,
        opacity: 0.7,
        sizeAttenuation: true,
      }),
    );
    sculpture.add(particles);

    scene.add(new THREE.AmbientLight(0xffd0b1, 1.8));
    const keyLight = new THREE.PointLight(0xff5934, 24, 18);
    keyLight.position.set(3.2, 2.8, 4.5);
    scene.add(keyLight);

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0, pulse: 0 };
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let frameId = 0;
    let isVisible = true;

    const resize = () => {
      const { width, height } = canvas.getBoundingClientRect();
      const safeWidth = Math.max(width, 1);
      const safeHeight = Math.max(height, 1);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
      renderer.setSize(safeWidth, safeHeight, false);
      camera.aspect = safeWidth / safeHeight;
      camera.position.z = safeWidth < 560 ? 12 : 10;
      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
    };

    const onPointerMove = (event: PointerEvent) => {
      const bounds = canvas.getBoundingClientRect();
      const inside =
        event.clientX >= bounds.left &&
        event.clientX <= bounds.right &&
        event.clientY >= bounds.top &&
        event.clientY <= bounds.bottom;
      pointer.targetX = inside
        ? ((event.clientX - bounds.left) / bounds.width - 0.5) * 2
        : 0;
      pointer.targetY = inside
        ? ((event.clientY - bounds.top) / bounds.height - 0.5) * 2
        : 0;
    };

    const onPointerDown = (event: PointerEvent) => {
      const bounds = canvas.getBoundingClientRect();
      if (
        event.clientX >= bounds.left &&
        event.clientX <= bounds.right &&
        event.clientY >= bounds.top &&
        event.clientY <= bounds.bottom
      ) {
        pointer.pulse = Math.min(pointer.pulse + 1.35, 2.4);
      }
    };

    const animate = () => {
      pointer.x += (pointer.targetX - pointer.x) * 0.035;
      pointer.y += (pointer.targetY - pointer.y) * 0.035;
      pointer.pulse *= 0.94;
      sculpture.rotation.y += reducedMotion ? 0 : 0.0015;
      sculpture.rotation.y += pointer.x * 0.035;
      sculpture.rotation.x += (pointer.y * 0.24 - sculpture.rotation.x) * 0.035;
      sculpture.position.x += (pointer.x * 0.2 - sculpture.position.x) * 0.04;
      sculpture.position.y += (-pointer.y * 0.16 - sculpture.position.y) * 0.04;
      sculpture.scale.setScalar(1 + pointer.pulse * 0.055);
      core.rotation.x -= reducedMotion ? 0 : 0.001;
      core.rotation.y += pointer.pulse * 0.002;
      core.scale.setScalar(1 + pointer.pulse * 0.045);
      coreMaterial.opacity = 0.68 + pointer.pulse * 0.11;
      innerMaterial.emissiveIntensity = 0.65 + pointer.pulse * 0.75;
      rings.forEach((ring, index) => {
        ring.rotation.z += reducedMotion ? 0 : (index + 1) * 0.00055;
        ringMaterials[index].opacity =
          (index === 1 ? 0.62 : 0.24) + pointer.pulse * 0.12;
      });
      particles.rotation.y -= reducedMotion ? 0 : 0.0004;
      renderer.render(scene, camera);
      if (!reducedMotion && isVisible) frameId = requestAnimationFrame(animate);
    };

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible && !reducedMotion) {
        cancelAnimationFrame(frameId);
        frameId = requestAnimationFrame(animate);
      } else {
        cancelAnimationFrame(frameId);
      }
    });

    resize();
    observer.observe(canvas);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown);

    if (reducedMotion) {
      renderer.render(scene, camera);
    } else {
      frameId = requestAnimationFrame(animate);
    }

    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      coreGeometry.dispose();
      coreMaterial.dispose();
      inner.geometry.dispose();
      innerMaterial.dispose();
      rings.forEach((ring) => ring.geometry.dispose());
      ringMaterials.forEach((material) => material.dispose());
      particleGeometry.dispose();
      particles.material.dispose();
      renderer.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} className="scene-canvas" aria-hidden="true" />;
}
