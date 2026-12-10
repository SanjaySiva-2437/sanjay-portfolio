import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useLoader } from '@react-three/fiber'
import * as THREE from 'three'

/* ---------- Shaders ---------- */

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`

const fragmentShader = /* glsl */ `
  uniform sampler2D uColor;
  uniform sampler2D uDepth;
  uniform vec2 uMouse;      // -1..1
  uniform vec2 uRes;        // screen size
  uniform vec2 uMediaRes;   // image size
  uniform float uStrength;  // how far pixels move
  uniform float uFocus;     // depth that stays still (0 = far, 1 = near)
  uniform float uZoom;      // slight zoom so edges never show
  varying vec2 vUv;

  // Fit the image like CSS "object-fit: cover"
  vec2 coverUv(vec2 uv) {
    float screenRatio = uRes.x / uRes.y;
    float mediaRatio = uMediaRes.x / uMediaRes.y;
    vec2 scale = vec2(1.0);
    if (screenRatio > mediaRatio) scale.y = mediaRatio / screenRatio;
    else scale.x = screenRatio / mediaRatio;
    return (uv - 0.5) * scale + 0.5;
  }

  // Slightly blurred depth to avoid tearing at hard edges
  float depthAt(vec2 uv) {
    vec2 px = 2.0 / uMediaRes;
    float d = texture2D(uDepth, uv).r * 0.4;
    d += texture2D(uDepth, uv + vec2(px.x, 0.0)).r * 0.15;
    d += texture2D(uDepth, uv - vec2(px.x, 0.0)).r * 0.15;
    d += texture2D(uDepth, uv + vec2(0.0, px.y)).r * 0.15;
    d += texture2D(uDepth, uv - vec2(0.0, px.y)).r * 0.15;
    return d;
  }

  void main() {
    vec2 uv = coverUv(vUv);
    uv = (uv - 0.5) / uZoom + 0.5;

    float d = depthAt(uv);
    vec2 offset = uMouse * (d - uFocus) * uStrength;
    vec2 shifted = clamp(uv + offset, 0.001, 0.999);

    gl_FragColor = vec4(texture2D(uColor, shifted).rgb, 1.0);
  }
`

/* ---------- Scene ---------- */

function DepthPlane() {
  const material = useRef<THREE.ShaderMaterial>(null)
  const mouse = useRef({ x: 0, y: 0, active: false })

  const [still, depth] = useLoader(THREE.TextureLoader, ['/hero/city.jpg', '/hero/city-depth.png'])

  const reduceMotion = useMemo(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    [],
  )

  const uniforms = useMemo(() => {
    const img = still.image as HTMLImageElement
    return {
      uColor: { value: still as THREE.Texture },
      uDepth: { value: depth },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uRes: { value: new THREE.Vector2(1, 1) },
      uMediaRes: { value: new THREE.Vector2(img.width, img.height) },
      uStrength: { value: 0.035 },
      uFocus: { value: 0.35 },
      uZoom: { value: 1.06 },
    }
  }, [still, depth])

  // Video: starts after the still is showing, then replaces it
  const [video] = useState(() => {
    const v = document.createElement('video')
    v.src = '/hero/city.mp4'
    v.muted = true
    v.loop = true
    v.playsInline = true
    v.preload = 'auto'
    return v
  })

  useEffect(() => {
    if (reduceMotion) return
    const texture = new THREE.VideoTexture(video)
    const onPlaying = () => {
      video.playbackRate = 0.7
      uniforms.uColor.value = texture
    }
    video.addEventListener('playing', onPlaying)
    video.play().catch(() => {
      // autoplay blocked: the still image stays
    })
    return () => {
      video.removeEventListener('playing', onPlaying)
      video.pause()
      texture.dispose()
    }
  }, [video, uniforms, reduceMotion])

  // Mouse tracking
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1
      mouse.current.y = -((e.clientY / window.innerHeight) * 2 - 1)
      mouse.current.active = true
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  useFrame((state, delta) => {
    const m = material.current
    if (!m) return
    m.uniforms.uRes.value.set(state.size.width, state.size.height)
    if (reduceMotion) return

    // Follow the mouse, or drift slowly on its own (phones)
    const t = state.clock.elapsedTime
    const tx = mouse.current.active ? mouse.current.x : Math.sin(t * 0.25) * 0.5
    const ty = mouse.current.active ? mouse.current.y : Math.cos(t * 0.2) * 0.3
    const ease = Math.min(1, delta * 2.5)
    m.uniforms.uMouse.value.x += (tx - m.uniforms.uMouse.value.x) * ease
    m.uniforms.uMouse.value.y += (ty - m.uniforms.uMouse.value.y) * ease
  })

  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={material}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        depthWrite={false}
      />
    </mesh>
  )
}

export default function DepthCity() {
  return (
    <Canvas flat linear dpr={[1, 1.5]} gl={{ antialias: false, powerPreference: 'high-performance' }}>
      <DepthPlane />
    </Canvas>
  )
}