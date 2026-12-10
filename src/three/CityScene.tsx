import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import * as THREE from 'three'

/* ---------- Helpers ---------- */

// Seeded random so the city looks the same on every visit
function seeded(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return s / 2147483647
  }
}

type Building = { x: number; z: number; w: number; d: number; h: number }

function makeBuildings(count: number): Building[] {
  const r = seeded(42)
  const list: Building[] = []
  for (let i = 0; i < count; i++) {
    let x = (r() - 0.5) * 80
    if (Math.abs(x) < 4) x += x < 0 ? -4 : 4 // keep the street in the middle clear
    const z = -r() * 95
    const w = 1 + r() * 2.5
    const d = 1 + r() * 2.5
    const h = 2 + Math.pow(r(), 2) * 24 // mostly low, a few tall towers
    list.push({ x, z, w, d, h })
  }
  return list
}

/* ---------- Buildings ---------- */

function Buildings({ data }: { data: Building[] }) {
  const ref = useRef<THREE.InstancedMesh>(null)

  useLayoutEffect(() => {
    const mesh = ref.current
    if (!mesh) return
    const o = new THREE.Object3D()
    data.forEach((b, i) => {
      o.position.set(b.x, b.h / 2, b.z)
      o.scale.set(b.w, b.h, b.d)
      o.updateMatrix()
      mesh.setMatrixAt(i, o.matrix)
    })
    mesh.instanceMatrix.needsUpdate = true
  }, [data])

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, data.length]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#0b0e1f" roughness={0.6} metalness={0.5} />
    </instancedMesh>
  )
}

/* ---------- Windows + neon signs ---------- */

type Light = { pos: [number, number, number]; scale: [number, number, number]; color: THREE.Color }

function CityLights({ data }: { data: Building[] }) {
  const ref = useRef<THREE.InstancedMesh>(null)

  const lights = useMemo(() => {
    const r = seeded(99)
    const pink = new THREE.Color('#ff2a6d')
    const cyan = new THREE.Color('#05d9e8')
    const yellow = new THREE.Color('#f9f002')
    const blue = new THREE.Color('#9fb4ff')
    const out: Light[] = []

    data.forEach((b) => {
      const face = b.z + b.d / 2 + 0.02

      // Small dim windows
      const windows = Math.floor(r() * 9)
      for (let k = 0; k < windows; k++) {
        out.push({
          pos: [b.x + (r() - 0.5) * b.w * 0.8, 0.5 + r() * (b.h - 1), face],
          scale: [0.18, 0.12, 0.02],
          color: (r() < 0.5 ? yellow : blue).clone().multiplyScalar(0.4 + r() * 0.8),
        })
      }

      // Bright neon strips (these are what bloom makes glow)
      const p = r()
      const neon = (r() < 0.5 ? pink : cyan).clone().multiplyScalar(3)
      if (p < 0.25) {
        out.push({ pos: [b.x + (r() - 0.5) * b.w * 0.7, b.h * 0.55, face], scale: [0.08, b.h * 0.5, 0.02], color: neon })
      } else if (p < 0.45) {
        out.push({ pos: [b.x, b.h - 0.4, face], scale: [b.w * 0.95, 0.12, 0.02], color: neon })
      }
    })
    return out
  }, [data])

  useLayoutEffect(() => {
    const mesh = ref.current
    if (!mesh) return
    const o = new THREE.Object3D()
    lights.forEach((l, i) => {
      o.position.set(...l.pos)
      o.scale.set(...l.scale)
      o.updateMatrix()
      mesh.setMatrixAt(i, o.matrix)
      mesh.setColorAt(i, l.color)
    })
    mesh.instanceMatrix.needsUpdate = true
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
  }, [lights])

  return (
    <instancedMesh key={lights.length} ref={ref} args={[undefined, undefined, lights.length]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshBasicMaterial toneMapped={false} />
    </instancedMesh>
  )
}

/* ---------- Flying traffic ---------- */

type Car = { away: boolean; x: number; y: number; z: number; speed: number }

function Traffic({ count, still }: { count: number; still: boolean }) {
  const ref = useRef<THREE.InstancedMesh>(null)
  const temp = useMemo(() => new THREE.Object3D(), [])

  const cars = useMemo<Car[]>(() => {
    const r = seeded(7)
    return Array.from({ length: count }, (_, i) => ({
      away: i % 2 === 0,
      x: i % 2 === 0 ? -1.4 : 1.4,
      y: 0.6 + r() * 5,
      z: -r() * 100,
      speed: 8 + r() * 12,
    }))
  }, [count])

  useLayoutEffect(() => {
    const mesh = ref.current
    if (!mesh) return
    const pink = new THREE.Color('#ff2a6d').multiplyScalar(4)
    const cyan = new THREE.Color('#05d9e8').multiplyScalar(4)
    cars.forEach((c, i) => mesh.setColorAt(i, c.away ? pink : cyan))
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
  }, [cars])

  useFrame((_, delta) => {
    const mesh = ref.current
    if (!mesh) return
    cars.forEach((c, i) => {
      if (!still) {
        c.z += (c.away ? -1 : 1) * c.speed * delta
        if (c.z < -100) c.z = 10
        if (c.z > 10) c.z = -100
      }
      temp.position.set(c.x, c.y, c.z)
      temp.scale.set(0.25, 0.07, 1.4)
      temp.updateMatrix()
      mesh.setMatrixAt(i, temp.matrix)
    })
    mesh.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshBasicMaterial toneMapped={false} />
    </instancedMesh>
  )
}

/* ---------- Camera that drifts with the mouse ---------- */

function CameraRig({ still }: { still: boolean }) {
  const mouse = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1
      mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  useFrame(({ camera }, delta) => {
    if (still) return
    const tx = mouse.current.x * 2.5
    const ty = 3 - mouse.current.y * 1.2
    camera.position.x += (tx - camera.position.x) * Math.min(1, delta * 2)
    camera.position.y += (ty - camera.position.y) * Math.min(1, delta * 2)
    camera.lookAt(0, 4, -40)
  })

  return null
}

/* ---------- Scene ---------- */

export default function CityScene() {
  const mobile = typeof window !== 'undefined' && window.innerWidth < 768
  const still =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const buildings = useMemo(() => makeBuildings(mobile ? 140 : 280), [mobile])

  return (
    <Canvas
      camera={{ position: [0, 3, 12], fov: 60 }}
      dpr={[1, 1.5]}
      gl={{ antialias: false, powerPreference: 'high-performance' }}
      onCreated={({ camera }) => camera.lookAt(0, 4, -40)}
    >
      <color attach="background" args={['#05060f']} />
      <fog attach="fog" args={['#05060f', 12, 85]} />

      <ambientLight intensity={0.25} />
      <pointLight position={[-12, 10, -10]} intensity={80} color="#ff2a6d" />
      <pointLight position={[12, 10, -25]} intensity={80} color="#05d9e8" />

      {/* Street */}
      <mesh rotation-x={-Math.PI / 2} position={[0, 0, -40]}>
        <planeGeometry args={[200, 200]} />
        <meshStandardMaterial color="#05060f" roughness={0.3} metalness={0.8} />
      </mesh>
      <gridHelper args={[200, 100, '#ff2a6d', '#1f2448']} position={[0, 0.01, -40]} />

      <Buildings data={buildings} />
      <CityLights data={buildings} />
      <Traffic count={mobile ? 20 : 40} still={still} />
      <CameraRig still={still} />

      <EffectComposer>
        <Bloom intensity={1.1} luminanceThreshold={0.2} luminanceSmoothing={0.9} mipmapBlur />
      </EffectComposer>
    </Canvas>
  )
}