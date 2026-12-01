import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

interface HeroGlassSceneProps {
  theme: 'dark' | 'light';
}

const _dummy = new THREE.Object3D();
const _targetColor = new THREE.Color();

export function HeroGlassScene({ theme }: HeroGlassSceneProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const themeRef = useRef<'dark' | 'light'>(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas');
        const gl = probe.getContext('webgl2') || probe.getContext('webgl');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    const width = container.clientWidth || 480;
    const height = container.clientHeight || 480;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.25, 6.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);

    container.appendChild(renderer.domElement);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // Studio 3-Point Monochrome Lighting Rig
    const hemiLight = new THREE.HemisphereLight(0xf5f5f5, 0x1a1a1a, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.1);
    keyLight.position.set(4, 5, 4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd4d4d8, 1.4);
    rimLight.position.set(-4.5, -2.5, -3.5);
    scene.add(rimLight);

    // Composite 7-Part Glass & Titanium Sculpture Group
    const sculpture = new THREE.Group();
    scene.add(sculpture);

    // 1. Primary Optical Glass Monolith (Faceted Icosahedron)
    const outerCrystalGeo = new THREE.IcosahedronGeometry(1.18, 0);
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      metalness: 0.05,
      roughness: 0.08,
      transmission: isSoftwareGl ? 0 : 0.92,
      transparent: true,
      opacity: isSoftwareGl ? 0.34 : 1,
      ior: 1.56,
      thickness: 1.4,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      envMapIntensity: 1.4,
      depthWrite: isSoftwareGl ? false : true,
    });
    const outerCrystal = new THREE.Mesh(outerCrystalGeo, glassMat);
    outerCrystal.renderOrder = 2;
    sculpture.add(outerCrystal);

    // 2. Inner Machined Dark Titanium Core
    const innerCoreGeo = new THREE.OctahedronGeometry(0.56, 0);
    const titaniumMat = new THREE.MeshStandardMaterial({
      color: 0x222226,
      metalness: 0.92,
      roughness: 0.22,
      envMapIntensity: 1.3,
    });
    const innerCore = new THREE.Mesh(innerCoreGeo, titaniumMat);
    innerCore.renderOrder = 1;
    sculpture.add(innerCore);

    // 3. Geodesic Architectural Wireframe Cage
    const cageGeo = new THREE.IcosahedronGeometry(1.36, 1);
    const cageEdgesGeo = new THREE.EdgesGeometry(cageGeo);
    const cageMat = new THREE.LineBasicMaterial({
      color: 0xa3a3a3,
      transparent: true,
      opacity: 0.28,
    });
    const cageLines = new THREE.LineSegments(cageEdgesGeo, cageMat);
    sculpture.add(cageLines);

    // 4-6. Three Concentric Gyroscopic Rings (Varied Roughness & Metalness)
    const ringMatOuter = new THREE.MeshStandardMaterial({
      color: 0xd9d9d9,
      metalness: 0.95,
      roughness: 0.14,
      envMapIntensity: 1.25,
    });
    const ringGeoOuter = new THREE.TorusGeometry(1.72, 0.022, 20, 96);
    const ringOuter = new THREE.Mesh(ringGeoOuter, ringMatOuter);
    ringOuter.rotation.set(Math.PI * 0.36, Math.PI * 0.14, 0);
    sculpture.add(ringOuter);

    const ringMatMid = new THREE.MeshStandardMaterial({
      color: 0x6b6b70,
      metalness: 0.85,
      roughness: 0.38,
      envMapIntensity: 1.1,
    });
    const ringGeoMid = new THREE.TorusGeometry(1.52, 0.018, 16, 84);
    const ringMid = new THREE.Mesh(ringGeoMid, ringMatMid);
    ringMid.rotation.set(-Math.PI * 0.28, Math.PI * 0.42, 0);
    sculpture.add(ringMid);

    const ringGeoInner = new THREE.TorusGeometry(1.94, 0.012, 14, 96);
    const ringMatInner = new THREE.MeshStandardMaterial({
      color: 0xa0a0a0,
      metalness: 0.65,
      roughness: 0.46,
    });
    const ringInner = new THREE.Mesh(ringGeoInner, ringMatInner);
    ringInner.rotation.set(Math.PI * 0.18, -Math.PI * 0.3, 0);
    sculpture.add(ringInner);

    // 7. Instanced Orbital Micro-Shards
    const shardCount = 36;
    const shardGeo = new THREE.OctahedronGeometry(0.045, 0);
    const shardMat = new THREE.MeshStandardMaterial({
      color: 0xe5e5e5,
      metalness: 0.8,
      roughness: 0.2,
    });
    const shards = new THREE.InstancedMesh(shardGeo, shardMat, shardCount);
    const shardData: {
      radius: number;
      angle: number;
      speed: number;
      yOffset: number;
      scale: number;
    }[] = [];

    for (let i = 0; i < shardCount; i++) {
      const radius = 2.0 + (i % 5) * 0.22;
      const angle = (i / shardCount) * Math.PI * 2;
      const speed = 0.12 + (i % 4) * 0.05;
      const yOffset = ((i % 7) - 3) * 0.28;
      const scale = 0.55 + (i % 5) * 0.22;
      shardData.push({ radius, angle, speed, yOffset, scale });

      _dummy.position.set(
        Math.cos(angle) * radius,
        yOffset,
        Math.sin(angle) * radius
      );
      _dummy.scale.setScalar(scale);
      _dummy.updateMatrix();
      shards.setMatrixAt(i, _dummy.matrix);
    }
    shards.instanceMatrix.needsUpdate = true;
    shards.computeBoundingSphere();
    shards.frustumCulled = false;
    sculpture.add(shards);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer interaction state
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      pointer.targetX = THREE.MathUtils.clamp(nx, -1, 1);
      pointer.targetY = THREE.MathUtils.clamp(ny, -1, 1);
    };
    const handlePointerLeave = () => {
      pointer.targetX = 0;
      pointer.targetY = 0;
    };

    container.addEventListener('pointermove', handlePointerMove);
    container.addEventListener('pointerleave', handlePointerLeave);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || !gl.fenceSync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const renderScene = (elapsed: number, delta: number) => {
      const isDark = themeRef.current === 'dark';

      // Smoothly adapt monochrome glass/wireframe contrast to theme
      _targetColor.setHex(isDark ? 0xffffff : 0xd4d4d8);
      glassMat.color.lerp(_targetColor, 0.08);
      _targetColor.setHex(isDark ? 0xa3a3a3 : 0x52525b);
      cageMat.color.lerp(_targetColor, 0.08);
      cageMat.opacity = isDark ? 0.28 : 0.36;
      _targetColor.setHex(isDark ? 0x222226 : 0x18181b);
      titaniumMat.color.lerp(_targetColor, 0.08);
      _targetColor.setHex(isDark ? 0xe5e5e5 : 0x27272a);
      shardMat.color.lerp(_targetColor, 0.08);

      pointer.x = THREE.MathUtils.damp(pointer.x, pointer.targetX, 5, delta);
      pointer.y = THREE.MathUtils.damp(pointer.y, pointer.targetY, 5, delta);

      sculpture.rotation.y = elapsed * 0.16 + pointer.x * 0.45;
      sculpture.rotation.x = Math.sin(elapsed * 0.35) * 0.08 - pointer.y * 0.3;
      sculpture.position.y = Math.sin(elapsed * 0.9) * 0.1;

      outerCrystal.rotation.y = elapsed * 0.12;
      innerCore.rotation.y = -elapsed * 0.32;
      innerCore.rotation.x = elapsed * 0.2;

      ringOuter.rotation.z += delta * 0.22;
      ringMid.rotation.x -= delta * 0.18;
      ringInner.rotation.y += delta * 0.14;

      for (let i = 0; i < shardCount; i++) {
        const d = shardData[i];
        const a = d.angle + elapsed * d.speed;
        _dummy.position.set(
          Math.cos(a) * d.radius,
          d.yOffset + Math.sin(elapsed * 0.8 + i) * 0.08,
          Math.sin(a) * d.radius
        );
        _dummy.rotation.set(a, a * 0.6, 0);
        _dummy.scale.setScalar(d.scale);
        _dummy.updateMatrix();
        shards.setMatrixAt(i, _dummy.matrix);
      }
      shards.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);
    };

    if (prefersReducedMotion) {
      renderScene(0.6, 0.016);
    } else {
      const tick = () => {
        if (disposed) return;
        const delta = Math.min(clock.getDelta(), 0.05);
        const elapsed = clock.getElapsedTime();
        renderScene(elapsed, delta);
        if (isSoftwareGl) {
          afterDraw(tick);
        } else {
          frameId = requestAnimationFrame(tick);
        }
      };
      tick();
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);

      outerCrystalGeo.dispose();
      innerCoreGeo.dispose();
      cageGeo.dispose();
      cageEdgesGeo.dispose();
      ringGeoOuter.dispose();
      ringGeoMid.dispose();
      ringGeoInner.dispose();
      shardGeo.dispose();

      glassMat.dispose();
      titaniumMat.dispose();
      cageMat.dispose();
      ringMatOuter.dispose();
      ringMatMid.dispose();
      ringMatInner.dispose();
      shardMat.dispose();
      envTarget.dispose();

      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-label="Interactive 3D glass geometric sculpture"
      role="img"
      className="w-full h-full min-h-[340px] sm:min-h-[420px] lg:min-h-[480px] cursor-grab active:cursor-grabbing"
    />
  );
}
