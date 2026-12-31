import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { cn } from '@/lib/utils';

/**
 * Lightweight zero-credit procedural Three.js accent (Workflow #6 3D slot swap).
 * Renders a sculpted warm maple-and-olive GO.Land bowling pin inside a beveled
 * lodge medallion, paused offscreen via IntersectionObserver and respecting
 * prefers-reduced-motion.
 */
export function LodgeMedallion3D({
  className,
  label,
}: {
  className?: string;
  label: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setFallback(true);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'low-power',
      });
    } catch {
      setFallback(true);
      return;
    }

    const width = container.clientWidth || 180;
    const height = container.clientHeight || 180;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 40);
    camera.position.set(0, 0.3, 6.2);

    // Warm mountain lodge three-point lighting
    const hemi = new THREE.HemisphereLight(0xfff0d4, 0x3b281b, 1.1);
    scene.add(hemi);

    const key = new THREE.DirectionalLight(0xffcb82, 2.2);
    key.position.set(4, 5, 4);
    scene.add(key);

    const rim = new THREE.DirectionalLight(0x6c9a5f, 1.1);
    rim.position.set(-4, 2, -2);
    scene.add(rim);

    const group = new THREE.Group();
    scene.add(group);

    // Procedural sculpted bowling pin lathe profile
    const pinPts = [
      new THREE.Vector2(0.01, -1.25),
      new THREE.Vector2(0.32, -1.25),
      new THREE.Vector2(0.45, -0.95),
      new THREE.Vector2(0.56, -0.45),
      new THREE.Vector2(0.52, -0.05),
      new THREE.Vector2(0.32, 0.38),
      new THREE.Vector2(0.22, 0.65),
      new THREE.Vector2(0.29, 0.98),
      new THREE.Vector2(0.26, 1.22),
      new THREE.Vector2(0.01, 1.32),
    ];
    const pinGeo = new THREE.LatheGeometry(pinPts, 40);
    const pinMat = new THREE.MeshStandardMaterial({
      color: 0xf7eee0,
      roughness: 0.24,
      metalness: 0.08,
    });
    const pin = new THREE.Mesh(pinGeo, pinMat);
    pin.position.set(-0.22, -0.02, 0);
    pin.rotation.z = -0.14;
    group.add(pin);

    // Olive & amber neck stripes on the pin
    const stripeMatAmber = new THREE.MeshStandardMaterial({
      color: 0xc98229,
      roughness: 0.3,
      metalness: 0.2,
    });
    const stripeMatOlive = new THREE.MeshStandardMaterial({
      color: 0x35502f,
      roughness: 0.35,
      metalness: 0.15,
    });
    const band1 = new THREE.Mesh(
      new THREE.TorusGeometry(0.235, 0.036, 12, 36),
      stripeMatAmber
    );
    band1.rotation.x = Math.PI / 2;
    band1.position.y = 0.54;
    pin.add(band1);

    const band2 = new THREE.Mesh(
      new THREE.TorusGeometry(0.255, 0.032, 12, 36),
      stripeMatOlive
    );
    band2.rotation.x = Math.PI / 2;
    band2.position.y = 0.7;
    pin.add(band2);

    // Companion carved wooden / basalt bowling ball
    const ballGeo = new THREE.SphereGeometry(0.46, 32, 28);
    const ballMat = new THREE.MeshStandardMaterial({
      color: 0x415e37,
      roughness: 0.28,
      metalness: 0.25,
    });
    const ball = new THREE.Mesh(ballGeo, ballMat);
    ball.position.set(0.55, -0.78, 0.38);
    group.add(ball);

    // Subtle timber plinth ring
    const ringGeo = new THREE.TorusGeometry(1.42, 0.055, 14, 60);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xc98229,
      roughness: 0.35,
      metalness: 0.55,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.y = 0.15;
    group.add(ring);

    let pointerX = 0;
    let pointerY = 0;
    const onMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.7;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.4;
    };
    container.addEventListener('pointermove', onMove, { passive: true });

    let isVisible = true;
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    const onVisibility = () => {
      if (document.hidden) isVisible = false;
    };
    document.addEventListener('visibilitychange', onVisibility);

    let rafId = 0;
    const clock = new THREE.Clock();
    const renderFrame = () => {
      rafId = requestAnimationFrame(renderFrame);
      if (!isVisible) return;
      const t = clock.getElapsedTime();
      group.rotation.y = t * 0.48 + pointerX * 1.1;
      group.rotation.x = Math.sin(t * 0.6) * 0.08 + pointerY * 0.6;
      ring.rotation.x = Math.sin(t * 0.35) * 0.22;
      renderer.render(scene, camera);
    };
    renderFrame();

    const onResize = () => {
      const w = container.clientWidth || 180;
      const h = container.clientHeight || 180;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(container);

    return () => {
      cancelAnimationFrame(rafId);
      container.removeEventListener('pointermove', onMove);
      document.removeEventListener('visibilitychange', onVisibility);
      io.disconnect();
      ro.disconnect();
      pinGeo.dispose();
      pinMat.dispose();
      stripeMatAmber.dispose();
      stripeMatOlive.dispose();
      ballGeo.dispose();
      ballMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      className={cn(
        'relative flex items-center justify-center rounded-full border border-[#c98229]/30 bg-[radial-gradient(circle_at_35%_25%,#3b2b1e_0%,#201b17_70%)] shadow-[0_18px_40px_-14px_rgba(32,27,23,0.45)]',
        className
      )}
      role="img"
      aria-label={label}
    >
      {fallback ? (
        <svg viewBox="0 0 120 120" className="size-24" fill="none" aria-hidden="true">
          <circle cx="60" cy="60" r="46" stroke="#c98229" strokeWidth="2.5" strokeOpacity="0.65" />
          <path
            d="M52 28C57 28 60 33 59 40C58 46 61 54 61 62C61 73 57 84 52 84C47 84 43 73 43 62C43 54 46 46 45 40C44 33 47 28 52 28Z"
            fill="#f7eee0"
          />
          <rect x="45.5" y="45" width="13" height="4" rx="2" fill="#c98229" />
          <rect x="46" y="51" width="12" height="3.2" rx="1.6" fill="#35502f" />
          <circle cx="72" cy="70" r="14" fill="#4e6e43" />
        </svg>
      ) : (
        <div ref={containerRef} className="size-full overflow-hidden rounded-full" />
      )}
    </div>
  );
}
