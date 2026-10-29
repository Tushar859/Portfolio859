import { useEffect, useRef } from 'react';

/**
 * ParticleGlobe — WebGPU/WebGL particle sphere using Three.js.
 * Falls back to WebGL2 automatically if WebGPU is unavailable.
 * Particles are colored with the portfolio's neon cyan/purple palette.
 * The globe rotates slowly and responds to mouse movement.
 * Press/hold → particles scatter; release → they reform.
 */
const ParticleGlobe = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    let renderer, scene, camera, points, animId;
    let mouseX = 0, mouseY = 0;
    let targetRotX = 0, targetRotY = 0;
    let isPressed = false;
    let scatterAmount = 0;

    const PARTICLE_COUNT = 8000;
    const GLOBE_RADIUS = 1.6;

    const init = async () => {
      // ── Dynamic import so Vite doesn't choke if three/webgpu isn't available ──
      let THREE;
      let WebGPURenderer = null;

      try {
        // Try WebGPU renderer first (three/webgpu)
        const webgpuMod = await import('three/webgpu');
        THREE = webgpuMod;
        WebGPURenderer = webgpuMod.WebGPURenderer ?? webgpuMod.default?.WebGPURenderer;
      } catch {
        // fallback to standard three
      }

      if (!THREE) {
        THREE = await import('three');
      }

      // ── Scene setup ──
      scene = new THREE.Scene();
      const w = containerRef.current.clientWidth || 600;
      const h = containerRef.current.clientHeight || 600;
      camera = new THREE.PerspectiveCamera(55, w / h, 0.1, 100);
      camera.position.z = 4.5;

      // ── Renderer ──
      try {
        if (WebGPURenderer) {
          renderer = new WebGPURenderer({
            canvas: containerRef.current.querySelector('canvas'),
            antialias: true,
            alpha: true,
          });
          await renderer.init();
        }
      } catch { /* fall through */ }

      if (!renderer) {
        // Fallback: standard WebGL renderer
        const { WebGLRenderer } = await import('three');
        renderer = new WebGLRenderer({
          canvas: containerRef.current.querySelector('canvas'),
          antialias: true,
          alpha: true,
        });
      }

      renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
      renderer.setSize(w, h, false);

      // ── Geometry: particles distributed on a sphere surface ──
      const geometry = new THREE.BufferGeometry();
      const positions = new Float32Array(PARTICLE_COUNT * 3);
      const colors = new Float32Array(PARTICLE_COUNT * 3);
      const phases = new Float32Array(PARTICLE_COUNT);

      // Neon palette: cyan #00f5ff → purple #7c3aed → pink #f472b6
      const palette = [
        [0, 0.96, 1],       // cyan
        [0, 0.96, 1],
        [0.49, 0.23, 0.93], // purple
        [0.96, 0.44, 0.71], // pink
      ];

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        // Fibonacci sphere distribution (evenly spread)
        const phi = Math.acos(1 - (2 * (i + 0.5)) / PARTICLE_COUNT);
        const theta = Math.PI * (1 + Math.sqrt(5)) * i;

        const x = Math.sin(phi) * Math.cos(theta) * GLOBE_RADIUS;
        const y = Math.sin(phi) * Math.sin(theta) * GLOBE_RADIUS;
        const z = Math.cos(phi) * GLOBE_RADIUS;

        positions[i * 3]     = x;
        positions[i * 3 + 1] = y;
        positions[i * 3 + 2] = z;

        // Pick a neon color with slight randomness blending
        const col = palette[Math.floor(Math.random() * palette.length)];
        const jitter = 0.12;
        colors[i * 3]     = Math.min(1, col[0] + (Math.random() - 0.5) * jitter);
        colors[i * 3 + 1] = Math.min(1, col[1] + (Math.random() - 0.5) * jitter);
        colors[i * 3 + 2] = Math.min(1, col[2] + (Math.random() - 0.5) * jitter);

        phases[i] = Math.random() * Math.PI * 2;
      }

      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

      // ── Material ──
      const material = new THREE.PointsMaterial({
        size: 0.022,
        vertexColors: true,
        transparent: true,
        opacity: 0.85,
        sizeAttenuation: true,
      });

      points = new THREE.Points(geometry, material);
      scene.add(points);

      // ── Animate ──
      let t = 0;
      const basePositions = positions.slice();

      const tick = () => {
        animId = requestAnimationFrame(tick);
        t += 0.012;

        // Smooth mouse follow
        targetRotY += (mouseX * 0.8 - targetRotY) * 0.06;
        targetRotX += (mouseY * 0.5 - targetRotX) * 0.06;
        points.rotation.y += 0.0018 + targetRotY * 0.01;
        points.rotation.x += targetRotX * 0.01;

        // Press scatter: inflate particles outward
        const targetScatter = isPressed ? 1 : 0;
        scatterAmount += (targetScatter - scatterAmount) * 0.06;

        if (scatterAmount > 0.001) {
          const pos = points.geometry.attributes.position.array;
          for (let i = 0; i < PARTICLE_COUNT; i++) {
            const ix = i * 3;
            const bx = basePositions[ix];
            const by = basePositions[ix + 1];
            const bz = basePositions[ix + 2];
            const wave = Math.sin(t + phases[i]) * 0.3;
            const expand = 1 + scatterAmount * (wave + 0.5);
            pos[ix]     = bx * expand;
            pos[ix + 1] = by * expand;
            pos[ix + 2] = bz * expand;
          }
          points.geometry.attributes.position.needsUpdate = true;
        }

        // Gentle breathing pulse (always on)
        const breathe = 1 + Math.sin(t * 0.4) * 0.015;
        points.scale.setScalar(breathe);

        renderer.render(scene, camera);
      };

      tick();

      // ── Resize ──
      const onResize = () => {
        if (!containerRef.current) return;
        const W = containerRef.current.clientWidth;
        const H = containerRef.current.clientHeight;
        camera.aspect = W / H;
        camera.updateProjectionMatrix();
        renderer.setSize(W, H, false);
      };
      window.addEventListener('resize', onResize);

      // ── Mouse/touch interaction ──
      const onMouseMove = (e) => {
        const rect = containerRef.current.getBoundingClientRect();
        mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        mouseY = -((e.clientY - rect.top) / rect.height - 0.5) * 2;
      };
      const onTouchMove = (e) => {
        if (!e.touches[0]) return;
        const rect = containerRef.current.getBoundingClientRect();
        mouseX = ((e.touches[0].clientX - rect.left) / rect.width - 0.5) * 2;
        mouseY = -((e.touches[0].clientY - rect.top) / rect.height - 0.5) * 2;
      };
      const onPointerDown = () => { isPressed = true; };
      const onPointerUp   = () => { isPressed = false; };

      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('touchmove', onTouchMove, { passive: true });
      containerRef.current.addEventListener('pointerdown', onPointerDown);
      window.addEventListener('pointerup', onPointerUp);

      // Store cleanup refs
      containerRef.current._cleanup = () => {
        window.removeEventListener('resize', onResize);
        window.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('touchmove', onTouchMove);
        window.removeEventListener('pointerup', onPointerUp);
        cancelAnimationFrame(animId);
        geometry.dispose();
        material.dispose();
        renderer.dispose();
      };
    };

    init().catch(console.error);

    return () => {
      containerRef.current?._cleanup?.();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="particle-globe-wrapper"
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        cursor: 'grab',
        userSelect: 'none',
      }}
    >
      <canvas
        style={{ display: 'block', width: '100%', height: '100%' }}
        aria-label="Interactive particle globe — hold to expand"
      />
      {/* Hint label */}
      <div
        style={{
          position: 'absolute',
          bottom: '1rem',
          left: '50%',
          transform: 'translateX(-50%)',
          fontSize: '0.7rem',
          color: 'rgba(0,245,255,0.45)',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          pointerEvents: 'none',
          fontFamily: 'JetBrains Mono, monospace',
          whiteSpace: 'nowrap',
        }}
      >
        hold to expand
      </div>
    </div>
  );
};

export default ParticleGlobe;
