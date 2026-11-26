import { useEffect, useRef } from 'react';

const ParticleGlobe = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const PARTICLE_COUNT = prefersReduced ? 2000 : 10000;
    const GLOBE_RADIUS = 1.5;

    let renderer, scene, camera, points, animId;
    let mouseX = 0, mouseY = 0;
    let targetRotX = 0, targetRotY = 0;
    let morphProgress = 0;
    let morphTarget = 0;
    let isPressed = false;
    let t = 0;

    const init = async () => {
      let THREE;
      try {
        THREE = await import('three');
      } catch {
        return;
      }

      const el = containerRef.current;
      if (!el) return;

      scene = new THREE.Scene();
      const w = el.clientWidth || 500;
      const h = el.clientHeight || 500;
      camera = new THREE.PerspectiveCamera(50, w / h, 0.1, 100);
      camera.position.z = 4.2;

      /* renderer — try WebGPU then fall back to WebGL */
      let ok = false;
      try {
        const wgpu = await import('three/webgpu');
        if (wgpu.WebGPURenderer) {
          renderer = new wgpu.WebGPURenderer({
            canvas: el.querySelector('canvas'),
            antialias: true,
            alpha: true,
          });
          await renderer.init();
          ok = true;
        }
      } catch { /* ignore */ }

      if (!ok) {
        renderer = new THREE.WebGLRenderer({
          canvas: el.querySelector('canvas'),
          antialias: true,
          alpha: true,
        });
      }

      renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
      renderer.setSize(w, h, false);

      /* Geometry */
      const geometry = new THREE.BufferGeometry();
      const globePos = new Float32Array(PARTICLE_COUNT * 3);
      const wavePos = new Float32Array(PARTICLE_COUNT * 3);
      const curPos = new Float32Array(PARTICLE_COUNT * 3);
      const colors = new Float32Array(PARTICLE_COUNT * 3);
      const phases = new Float32Array(PARTICLE_COUNT);

      const palette = [
        [0.075, 0.72, 0.78],
        [0.05, 0.60, 0.68],
        [0.12, 0.85, 0.90],
        [0.08, 0.65, 0.75],
      ];

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const phi = Math.acos(1 - (2 * (i + 0.5)) / PARTICLE_COUNT);
        const theta = Math.PI * (1 + Math.sqrt(5)) * i;

        globePos[i * 3]     = Math.sin(phi) * Math.cos(theta) * GLOBE_RADIUS;
        globePos[i * 3 + 1] = Math.sin(phi) * Math.sin(theta) * GLOBE_RADIUS;
        globePos[i * 3 + 2] = Math.cos(phi) * GLOBE_RADIUS;

        const ang = (i / PARTICLE_COUNT) * Math.PI * 2 * 8;
        const rad = 0.2 + (i / PARTICLE_COUNT) * 2.5;
        wavePos[i * 3]     = Math.cos(ang) * rad;
        wavePos[i * 3 + 1] = Math.sin(i * 0.37) * 1.2;
        wavePos[i * 3 + 2] = Math.sin(ang) * rad * 0.5;

        curPos[i * 3]     = globePos[i * 3];
        curPos[i * 3 + 1] = globePos[i * 3 + 1];
        curPos[i * 3 + 2] = globePos[i * 3 + 2];

        const c = palette[Math.floor(Math.random() * palette.length)];
        const j = (Math.random() - 0.5) * 0.08;
        colors[i * 3]     = Math.max(0, Math.min(1, c[0] + j));
        colors[i * 3 + 1] = Math.max(0, Math.min(1, c[1] + j));
        colors[i * 3 + 2] = Math.max(0, Math.min(1, c[2] + j));

        phases[i] = Math.random() * Math.PI * 2;
      }

      geometry.setAttribute('position', new THREE.BufferAttribute(curPos, 3));
      geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

      const material = new THREE.PointsMaterial({
        size: PARTICLE_COUNT > 5000 ? 0.018 : 0.025,
        vertexColors: true,
        transparent: true,
        opacity: 0.9,
        sizeAttenuation: true,
      });

      points = new THREE.Points(geometry, material);
      scene.add(points);

      /* auto-morph cycle */
      let morphTimer;
      if (!prefersReduced) {
        morphTimer = setInterval(() => {
          morphTarget = morphTarget === 0 ? 1 : 0;
        }, 5000);
      }

      const lerp = (a, b, f) => a + (b - a) * f;

      const tick = () => {
        animId = requestAnimationFrame(tick);
        t += 0.008;

        targetRotY += (mouseX * 0.6 - targetRotY) * 0.05;
        targetRotX += (-mouseY * 0.3 - targetRotX) * 0.05;
        points.rotation.y += 0.0015 + targetRotY * 0.008;
        points.rotation.x = targetRotX;

        const tgt = isPressed ? 1 : morphTarget;
        morphProgress += (tgt - morphProgress) * (prefersReduced ? 0 : 0.015);

        const mp = Math.max(0, Math.min(1, morphProgress));
        const eased = mp < 0.5 ? 2 * mp * mp : -1 + (4 - 2 * mp) * mp;
        const pos = geometry.attributes.position.array;

        for (let i = 0; i < PARTICLE_COUNT; i++) {
          const ix = i * 3;
          const wave = Math.sin(t * 0.8 + phases[i]) * 0.04;
          pos[ix]     = lerp(globePos[ix]     + wave, wavePos[ix],     eased);
          pos[ix + 1] = lerp(globePos[ix + 1] + wave, wavePos[ix + 1], eased);
          pos[ix + 2] = lerp(globePos[ix + 2],        wavePos[ix + 2], eased);
        }
        geometry.attributes.position.needsUpdate = true;

        const breathe = 1 + Math.sin(t * 0.3) * 0.012;
        points.scale.setScalar(breathe);

        renderer.render(scene, camera);
      };
      tick();

      /* events */
      const onResize = () => {
        if (!containerRef.current) return;
        const W = containerRef.current.clientWidth;
        const H = containerRef.current.clientHeight;
        camera.aspect = W / H;
        camera.updateProjectionMatrix();
        renderer.setSize(W, H, false);
      };
      const onMouseMove = (e) => {
        const r = containerRef.current?.getBoundingClientRect();
        if (!r) return;
        mouseX = ((e.clientX - r.left) / r.width - 0.5) * 2;
        mouseY = ((e.clientY - r.top) / r.height - 0.5) * 2;
      };
      const onDown = () => { isPressed = true; };
      const onUp = () => { isPressed = false; };

      window.addEventListener('resize', onResize);
      window.addEventListener('mousemove', onMouseMove);
      el.addEventListener('pointerdown', onDown);
      window.addEventListener('pointerup', onUp);

      el._cleanup = () => {
        window.removeEventListener('resize', onResize);
        window.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('pointerup', onUp);
        clearInterval(morphTimer);
        cancelAnimationFrame(animId);
        geometry.dispose();
        material.dispose();
        try { renderer.dispose(); } catch { /* ok */ }
      };
    };

    init().catch(console.error);
    return () => containerRef.current?._cleanup?.();
  }, []);

  return (
    <div ref={containerRef} className="particle-globe" role="img" aria-label="Interactive teal particle globe">
      <canvas />
      <p className="globe-hint">hold · move · explore</p>
    </div>
  );
};

export default ParticleGlobe;
