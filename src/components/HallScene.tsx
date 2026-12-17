import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import type { Archetype } from '../data/archetypes';
import type { Seat } from '../engine/geometry';
import { screenCenter } from '../engine/geometry';

type Props = {
  archetype: Archetype;
  seat: Seat | null;
  movieTitle: string;
  trailerUrl?: string;
  reducedMotion: boolean;
};

function makeScreenTexture(title: string, accent: string, t: number) {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 576;
  const ctx = canvas.getContext('2d')!;
  // Sunset-sky placeholder scene: feels like a real cinema screen instead of a blank panel.
  const sky = ctx.createLinearGradient(0, 0, 0, canvas.height);
  sky.addColorStop(0,    '#1a1140');
  sky.addColorStop(0.45, '#6a3474');
  sky.addColorStop(0.75, '#e07b4c');
  sky.addColorStop(1,    '#2a1812');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Stars
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  for (let i = 0; i < 60; i++) {
    const sx = (i * 173) % canvas.width;
    const sy = ((i * 97) % Math.floor(canvas.height * 0.45));
    const s = (i % 3) * 0.6 + 0.4;
    ctx.fillRect(sx, sy, s, s);
  }
  // Moon
  ctx.beginPath();
  ctx.fillStyle = 'rgba(255,245,210,0.95)';
  ctx.arc(canvas.width * 0.30, canvas.height * 0.28, 28, 0, Math.PI * 2);
  ctx.fill();
  // Mountain silhouette
  ctx.fillStyle = '#1a0e14';
  ctx.beginPath();
  ctx.moveTo(0, canvas.height);
  ctx.lineTo(0, canvas.height * 0.78);
  ctx.lineTo(canvas.width * 0.25, canvas.height * 0.58);
  ctx.lineTo(canvas.width * 0.45, canvas.height * 0.72);
  ctx.lineTo(canvas.width * 0.68, canvas.height * 0.52);
  ctx.lineTo(canvas.width * 0.88, canvas.height * 0.70);
  ctx.lineTo(canvas.width, canvas.height * 0.63);
  ctx.lineTo(canvas.width, canvas.height);
  ctx.closePath();
  ctx.fill();

  if (title.trim()) {
    // Darken the sky so the title reads clearly.
    ctx.fillStyle = 'rgba(0,0,0,0.55)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  } else {
    // Subtle film-grain flicker only when idle.
    for (let i = 0; i < 20; i++) {
      const y = ((i * 37 + t * 60) % canvas.height);
      ctx.fillStyle = `rgba(255,255,255,${0.015 + ((i * 13) % 7) / 300})`;
      ctx.fillRect(0, y, canvas.width, 1);
    }
  }

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  if (title.trim()) {
    ctx.fillStyle = accent;
    ctx.font = 'bold 86px "Georgia", serif';
    ctx.fillText(title.toUpperCase(), canvas.width / 2, canvas.height / 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

function ScreenMesh({ archetype, title, trailerUrl }: { archetype: Archetype; title: string; trailerUrl?: string }) {
  const matRef = useRef<THREE.MeshBasicMaterial>(null!);
  const texRef = useRef<THREE.Texture | null>(null);
  const [videoReady, setVideoReady] = useState(false);
  const tick = useRef(0);

  // Create / tear down the <video> element whenever the trailer URL changes.
  useEffect(() => {
    setVideoReady(false);
    if (!trailerUrl) return;
    const v = document.createElement('video');
    v.src = trailerUrl;
    v.loop = true;
    v.muted = true;
    v.playsInline = true;
    v.autoplay = true;
    v.style.cssText = 'position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;left:-9999px;';
    document.body.appendChild(v);

    let vtex: THREE.VideoTexture | null = null;
    const onPlaying = () => {
      vtex = new THREE.VideoTexture(v);
      vtex.colorSpace = THREE.SRGBColorSpace;
      if (texRef.current) texRef.current.dispose();
      texRef.current = vtex;
      if (matRef.current) { matRef.current.map = vtex; matRef.current.needsUpdate = true; }
      setVideoReady(true);
    };
    v.addEventListener('playing', onPlaying);
    v.play().catch(() => { /* fall through to canvas-texture poster */ });

    return () => {
      v.removeEventListener('playing', onPlaying);
      v.pause();
      v.remove();
      vtex?.dispose();
    };
  }, [trailerUrl]);

  // Canvas-texture poster: used as idle look AND as fallback when the trailer isn't ready / fails.
  useFrame((_, dt) => {
    if (videoReady) return;
    tick.current += dt;
    if (tick.current > 0.16) {
      tick.current = 0;
      const next = makeScreenTexture(title, archetype.accent, performance.now() / 1000);
      if (texRef.current) texRef.current.dispose();
      texRef.current = next;
      if (matRef.current) {
        matRef.current.map = next;
        matRef.current.needsUpdate = true;
      }
    }
  });

  const geom = useMemo(() => {
    const { width, height, curvature } = archetype.screen;
    if (curvature <= 0.001) return new THREE.PlaneGeometry(width, height, 1, 1);
    const g = new THREE.PlaneGeometry(width, height, 24, 1);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const r = x / (width / 2);
      pos.setZ(i, -curvature * width * (1 - (1 - r * r)));
    }
    pos.needsUpdate = true;
    g.computeVertexNormals();
    return g;
  }, [archetype]);

  const center = screenCenter(archetype);
  return (
    <mesh geometry={geom} position={[center.x, center.y, center.z]}>
      <meshBasicMaterial ref={matRef} toneMapped={false} />
    </mesh>
  );
}

function HallBox({ archetype }: { archetype: Archetype }) {
  const { width, depth, height } = archetype.hall;
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, depth / 2]} receiveShadow>
        <planeGeometry args={[width, depth]} />
        <meshStandardMaterial color="#3a2a30" side={THREE.DoubleSide} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, height, depth / 2]}>
        <planeGeometry args={[width, depth]} />
        <meshStandardMaterial color="#2a1e24" side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, height / 2, depth]}>
        <planeGeometry args={[width, height]} />
        <meshStandardMaterial color="#331e26" side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[-width / 2, height / 2, depth / 2]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[depth, height]} />
        <meshStandardMaterial color="#38212a" side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[width / 2, height / 2, depth / 2]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[depth, height]} />
        <meshStandardMaterial color="#38212a" side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function SeatsMesh({ archetype }: { archetype: Archetype }) {
  // Short backrests so they don't block the screen from any seated POV.
  const items: { x: number; y: number; z: number }[] = [];
  for (const row of archetype.rows) {
    const rowWidth = (row.count - 1) * archetype.seatPitch;
    for (let c = 0; c < row.count; c++) {
      items.push({ x: -rowWidth / 2 + c * archetype.seatPitch, y: row.elevation + 0.25, z: row.z });
    }
  }
  return (
    <group>
      {items.map((p, i) => (
        <mesh key={i} position={[p.x, p.y, p.z]}>
          <boxGeometry args={[archetype.seatPitch * 0.78, 0.5, 0.55]} />
          <meshStandardMaterial color="#2d9c8a" roughness={0.6} />
        </mesh>
      ))}
    </group>
  );
}

// Fixed camera — snaps to the chosen seat (or an entrance view) and looks at the screen.
function CameraRig({ archetype, seat }: { archetype: Archetype; seat: Seat | null }) {
  const { camera } = useThree();
  useEffect(() => {
    const sc = screenCenter(archetype);
    if (seat) {
      camera.position.set(seat.x, seat.y, seat.z);
    } else {
      camera.position.set(0, archetype.hall.height * 0.5, archetype.hall.depth * 0.9);
    }
    camera.lookAt(sc.x, sc.y, sc.z);
  }, [seat, archetype, camera]);
  return null;
}

export function HallScene({ archetype, seat, movieTitle, trailerUrl }: Props) {
  const initialPos: [number, number, number] = [0, archetype.hall.height * 0.4, archetype.hall.depth * 0.95];
  return (
    <div className="scene">
      <Canvas
        camera={{ position: initialPos, fov: 60, near: 0.05, far: 200 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, powerPreference: 'low-power' }}
      >
        <color attach="background" args={['#05030a']} />
        <ambientLight intensity={0.55} />
        <pointLight position={[0, archetype.hall.height - 0.5, archetype.hall.depth / 2]} intensity={0.5} color="#8a5c34" />
        <pointLight position={[0, 2, 0]} intensity={0.6} color="#d9a060" distance={archetype.hall.depth} />
        <HallBox archetype={archetype} />
        <SeatsMesh archetype={archetype} />
        <ScreenMesh archetype={archetype} title={movieTitle} trailerUrl={trailerUrl} />
        <CameraRig archetype={archetype} seat={seat} />
      </Canvas>
    </div>
  );
}
