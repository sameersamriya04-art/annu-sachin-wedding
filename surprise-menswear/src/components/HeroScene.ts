import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

/**
 * Real-time hero sculpture: a floating champagne-gold hanger and orbit rings, lit by an
 * animated key light, with drifting dust. Lightweight (no model files, no textures).
 * Returns a cleanup function.
 */
export function mountHeroScene(canvas: HTMLCanvasElement, opts: { mobile: boolean }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !opts.mobile, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, opts.mobile ? 1.5 : 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;

  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(0, 0, 9);

  const gold = new THREE.MeshPhysicalMaterial({
    color: 0xc6a46a, metalness: 1, roughness: 0.2, clearcoat: 0.6, clearcoatRoughness: 0.15, envMapIntensity: 1.2,
  });
  const darkMetal = new THREE.MeshPhysicalMaterial({ color: 0x1a1a1a, metalness: 0.9, roughness: 0.32, envMapIntensity: 0.7 });

  const rig = new THREE.Group();
  scene.add(rig);

  // ── Hanger: hook + shoulders + bar, one smooth tube ──────────────────────
  const hanger = new THREE.Group();
  const shoulders = new THREE.CatmullRomCurve3(
    [
      [0, 0.55, 0], [-0.6, 0.25, 0], [-1.35, -0.18, 0], [-1.62, -0.42, 0], [-1.5, -0.56, 0],
      [0, -0.56, 0], [1.5, -0.56, 0], [1.62, -0.42, 0], [1.35, -0.18, 0], [0.6, 0.25, 0], [0, 0.55, 0],
    ].map(([x, y, z]) => new THREE.Vector3(x, y, z)),
    true, 'catmullrom', 0.35,
  );
  hanger.add(new THREE.Mesh(new THREE.TubeGeometry(shoulders, 260, 0.065, 20, true), gold));

  const hookPts: THREE.Vector3[] = [];
  for (let i = 0; i <= 60; i++) {
    const t = i / 60;
    if (t < 0.35) hookPts.push(new THREE.Vector3(0, 0.55 + (t / 0.35) * 0.45, 0));
    else {
      const a = Math.PI * 1.0 + ((t - 0.35) / 0.65) * Math.PI * 1.35;
      hookPts.push(new THREE.Vector3(0.28 + Math.cos(a) * 0.28, 1.0 + Math.sin(-a) * 0.32 + 0.0, 0));
    }
  }
  hanger.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(hookPts), 120, 0.045, 14, false), gold));
  const knot = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.2, 24), darkMetal);
  knot.position.y = 0.6;
  hanger.add(knot);
  hanger.scale.setScalar(opts.mobile ? 0.95 : 1.15);
  rig.add(hanger);

  // ── Orbit rings (sculptural depth) ───────────────────────────────────────
  const ringA = new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.012, 12, 220), gold);
  ringA.rotation.set(1.2, 0.2, 0);
  const ringB = new THREE.Mesh(new THREE.TorusGeometry(3.1, 0.006, 8, 220), gold);
  ringB.rotation.set(1.45, -0.5, 0.3);
  const ringC = new THREE.Mesh(new THREE.TorusGeometry(1.95, 0.03, 16, 160), darkMetal);
  ringC.rotation.set(0.2, 1.1, 0);
  rig.add(ringA, ringB, ringC);

  // ── Dust ──────────────────────────────────────────────────────────────────
  const count = opts.mobile ? 140 : 360;
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 12;
    pos[i * 3 + 1] = (Math.random() - 0.5) * 8;
    pos[i * 3 + 2] = (Math.random() - 0.5) * 6;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({
    color: 0xd8bf8f, size: 0.025, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending,
  }));
  scene.add(dust);

  // ── Lights ────────────────────────────────────────────────────────────────
  const key = new THREE.SpotLight(0xfff1d6, 60, 30, 0.5, 0.7, 1.4);
  key.position.set(-4, 5, 6);
  scene.add(key, key.target);
  const rim = new THREE.PointLight(0xc6a46a, 30, 20, 1.6);
  rim.position.set(4, -1, -3);
  scene.add(rim);
  scene.add(new THREE.AmbientLight(0x404040, 0.6));

  // ── Interaction ──────────────────────────────────────────────────────────
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  const onPointer = (e: PointerEvent) => {
    pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
  };
  window.addEventListener('pointermove', onPointer, { passive: true });

  let scrollP = 0;
  const onScroll = () => { scrollP = Math.min(1, window.scrollY / window.innerHeight); };
  window.addEventListener('scroll', onScroll, { passive: true });

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas.parentElement!;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Push the sculpture right on wide screens, centre-top on phones.
    rig.position.set(w > 900 ? 1.9 : 0, w > 900 ? 0.1 : 1.0, 0);
    camera.updateProjectionMatrix();
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(canvas.parentElement!);

  let visible = true;
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
  io.observe(canvas);

  const clock = new THREE.Clock();
  let raf = 0;
  const tick = () => {
    raf = requestAnimationFrame(tick);
    if (!visible || document.hidden) return;
    const t = clock.getElapsedTime();
    pointer.x += (pointer.tx - pointer.x) * 0.05;
    pointer.y += (pointer.ty - pointer.y) * 0.05;

    hanger.rotation.y = t * 0.45 + pointer.x * 0.6;
    hanger.rotation.x = pointer.y * 0.25;
    hanger.position.y = Math.sin(t * 0.9) * 0.12;
    ringA.rotation.z = t * 0.12;
    ringB.rotation.z = -t * 0.08;
    ringC.rotation.x = 0.2 + t * 0.15;
    rig.rotation.y = pointer.x * 0.18;
    rig.rotation.x = pointer.y * 0.1;
    dust.rotation.y = t * 0.02;
    dust.position.y = Math.sin(t * 0.3) * 0.1;

    // Light sweep
    key.position.x = -4 + Math.sin(t * 0.4) * 2.5;
    rim.intensity = 26 + Math.sin(t * 1.3) * 8;

    // Depth on scroll: dolly in and lift away like a camera move
    camera.position.z = 9 - scrollP * 2.5;
    camera.position.y = scrollP * 1.4;
    rig.rotation.z = scrollP * 0.25;

    renderer.render(scene, camera);
  };
  tick();

  return () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
    io.disconnect();
    window.removeEventListener('pointermove', onPointer);
    window.removeEventListener('scroll', onScroll);
    scene.traverse((o) => { if ((o as THREE.Mesh).geometry) (o as THREE.Mesh).geometry.dispose(); });
    gold.dispose(); darkMetal.dispose(); envTex.dispose(); pmrem.dispose();
    renderer.dispose();
  };
}
