import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  createExplorerModel,
  createGemModel,
  createMonsterModel,
  createPrasastiBoxModel,
  populateJungleScenery,
} from '../game3d/models';
import {
  createContactShadowTexture,
  createGrassPathTexture,
  createStonePlatformTexture,
  detectSoftwareWebGL,
} from '../game3d/textures';

const _targetLook = new THREE.Vector3(0.4, 1.35, 0);

export const Hero3DShowcase: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pointerTiltRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const mount = containerRef.current;
    if (!mount) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setSize(mount.clientWidth || 520, mount.clientHeight || 380);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xd8f3dc);
    scene.fog = new THREE.FogExp2(0xd8f3dc, 0.022);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(
      42,
      (mount.clientWidth || 520) / (mount.clientHeight || 380),
      0.1,
      120
    );
    camera.position.set(0.8, 3.0, 8.6);
    camera.lookAt(_targetLook);

    // 3-point warm/cool outdoor studio rig
    const hemiLight = new THREE.HemisphereLight(0xd8f3dc, 0x1b4332, 0.85);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xfffbeb, 1.9);
    sunLight.position.set(8, 12, 7);
    sunLight.castShadow = !isSoftwareGl;
    sunLight.shadow.mapSize.set(1024, 1024);
    sunLight.shadow.camera.left = -10;
    sunLight.shadow.camera.right = 10;
    sunLight.shadow.camera.top = 10;
    sunLight.shadow.camera.bottom = -10;
    sunLight.shadow.bias = -0.0005;
    sunLight.shadow.normalBias = 0.02;
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0x95d5b2, 0.6);
    rimLight.position.set(-7, 5, -6);
    scene.add(rimLight);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();

    // Extended valley floor
    const groundTex = createGrassPathTexture(maxAniso);
    groundTex.repeat.set(10, 4);
    const groundGeo = new THREE.PlaneGeometry(70, 32);
    const groundMat = new THREE.MeshStandardMaterial({
      map: groundTex,
      roughness: 0.92,
      metalness: 0.02,
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    // Stepped stone platform
    const platTex = createStonePlatformTexture(maxAniso);
    const platGeo = new THREE.BoxGeometry(2.6, 0.4, 1.8);
    const platMat = new THREE.MeshStandardMaterial({
      map: platTex,
      roughness: 0.78,
      metalness: 0.08,
    });
    const platform = new THREE.Mesh(platGeo, platMat);
    platform.position.set(-0.2, 1.55, -0.2);
    platform.castShadow = true;
    platform.receiveShadow = true;
    scene.add(platform);

    // Kotak Prasasti (?)
    const prasasti = createPrasastiBoxModel(1, false, maxAniso);
    prasasti.group.position.set(-0.2, 2.95, -0.2);
    scene.add(prasasti.group);

    // Floating Sapphire Gem
    const gem = createGemModel(isSoftwareGl);
    gem.position.set(-2.3, 2.1, 0.1);
    scene.add(gem);

    // Explorer Hero
    const explorer = createExplorerModel('penjelajah');
    explorer.group.position.set(-2.1, 0, 0.45);
    explorer.group.rotation.y = 0.25;
    scene.add(explorer.group);

    // T-Rex Monster facing explorer
    const trex = createMonsterModel('trex', maxAniso);
    trex.group.position.set(2.35, 0, 0.35);
    trex.group.rotation.y = Math.PI - 0.28;
    trex.group.scale.setScalar(1.12);
    scene.add(trex.group);

    // Soft Contact Shadows
    const shadowTex = createContactShadowTexture();
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.5,
    });
    const shadowGeo = new THREE.PlaneGeometry(1.4, 1.1);
    const playerShadow = new THREE.Mesh(shadowGeo, shadowMat);
    playerShadow.rotation.x = -Math.PI / 2;
    playerShadow.position.set(-2.1, 0.02, 0.45);
    const trexShadow = new THREE.Mesh(shadowGeo, shadowMat);
    trexShadow.rotation.x = -Math.PI / 2;
    trexShadow.scale.set(1.6, 1.3, 1);
    trexShadow.position.set(2.35, 0.02, 0.35);
    scene.add(playerShadow, trexShadow);

    const disposeScenery = populateJungleScenery(scene, -24, 24);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const handleResize = () => {
      if (!mount) return;
      const w = mount.clientWidth || 520;
      const h = mount.clientHeight || 380;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    let disposed = false;
    let frameId = 0;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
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
    }

    const tick = () => {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;

      // Explorer idle bounce & arm wave
      explorer.bodyGroup.position.y = Math.abs(Math.sin(t * 2.4)) * 0.06;
      explorer.leftArm.rotation.z = Math.sin(t * 2.4) * 0.25;
      explorer.rightArm.rotation.z = -0.35 + Math.cos(t * 2.4) * 0.25;
      explorer.headGroup.rotation.y = Math.sin(t * 1.1) * 0.12;

      // T-Rex intimidating chomp, tail sway, and heavy breathing stomp
      if (trex.jawPivot) {
        trex.jawPivot.rotation.z = -0.14 - Math.max(0, Math.sin(t * 3.2)) * 0.34;
      }
      if (trex.tailPivot) {
        trex.tailPivot.rotation.y = Math.sin(t * 2.4) * 0.24;
      }
      trex.bodyGroup.position.y = Math.abs(Math.sin(t * 2.1)) * 0.05;
      trex.leftLeg.rotation.z = Math.sin(t * 2.1) * 0.14;
      trex.rightLeg.rotation.z = -Math.sin(t * 2.1) * 0.14;

      // Prasasti box hover & Gem spin
      prasasti.group.position.y = 2.95 + Math.sin(t * 2.2) * 0.08;
      prasasti.cubeMesh.rotation.y = Math.sin(t * 0.9) * 0.18;
      gem.rotation.y = t * 1.9;
      gem.position.y = 2.1 + Math.sin(t * 3.0) * 0.14;

      // Smooth damped camera parallax on pointer move
      const targetCamX = 0.75 + pointerTiltRef.current.x * 1.1;
      const targetCamY = 2.9 + pointerTiltRef.current.y * 0.65;
      camera.position.x = THREE.MathUtils.damp(camera.position.x, targetCamX, 5, dt);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, targetCamY, 5, dt);
      camera.lookAt(_targetLook);

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      disposeScenery();
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const m = obj as THREE.Mesh;
          m.geometry.dispose();
          if (Array.isArray(m.material)) m.material.forEach((mat) => mat.dispose());
          else m.material.dispose();
        }
      });
      groundTex.dispose();
      platTex.dispose();
      shadowTex.dispose();
      envTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      className="relative w-full h-[320px] sm:h-[380px] lg:h-[420px] rounded-2xl overflow-hidden border border-[#1B4332]/20 bg-[#D8F3DC] shadow-sm"
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
        const ny = -(((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1);
        pointerTiltRef.current = { x: nx, y: ny };
      }}
      onPointerLeave={() => {
        pointerTiltRef.current = { x: 0, y: 0 };
      }}
    >
      <div
        ref={containerRef}
        className="w-full h-full"
        role="img"
        aria-label="Diorama 3D NusaQuest menampilkan petualang menghadapi monster T-Rex di depan Kotak Prasasti"
      />
      <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
        <span className="px-3 py-1.5 rounded-lg bg-[#1B4332]/90 text-[#FDF6E3] text-[11px] font-bold border border-[#F59E0B]/50">
          Arena Ekspedisi 3D · Monster T-Rex &amp; Kotak Prasasti
        </span>
        <span className="hidden sm:inline-block px-2.5 py-1 rounded-lg bg-[#FDF6E3]/90 text-[#1B4332] text-[11px] font-semibold border border-[#1B4332]/15">
          Gerakkan kursor untuk lihat sudut 3D
        </span>
      </div>
    </div>
  );
};
