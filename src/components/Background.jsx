import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mouse } from '../mouse'

const reduce =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

function Stars({ count = 900 }) {
  const ref = useRef()

  const { positions, colors } = useMemo(() => {
    const p = new Float32Array(count * 3)
    const c = new Float32Array(count * 3)
    const gold = new THREE.Color('#ffc83d')
    const white = new THREE.Color('#ffffff')
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * 40
      p[i * 3 + 1] = (Math.random() - 0.5) * 40
      p[i * 3 + 2] = (Math.random() - 0.5) * 40 - 5
      const col = Math.random() < 0.12 ? gold : white
      c[i * 3] = col.r
      c[i * 3 + 1] = col.g
      c[i * 3 + 2] = col.b
    }
    return { positions: p, colors: c }
  }, [count])

  useFrame((_, dt) => {
    const m = ref.current
    if (!m || reduce) return
    const max = Math.max(1, document.body.scrollHeight - window.innerHeight)
    const scroll = window.scrollY / max
    m.rotation.y += dt * 0.012
    m.rotation.x = THREE.MathUtils.lerp(m.rotation.x, mouse.y * 0.08 + scroll * 0.7, 0.04)
    m.position.x = THREE.MathUtils.lerp(m.position.x, mouse.x * 0.7, 0.04)
    m.position.y = THREE.MathUtils.lerp(m.position.y, scroll * 2.5, 0.05)
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.07}
        vertexColors
        sizeAttenuation
        transparent
        opacity={0.9}
        depthWrite={false}
      />
    </points>
  )
}

export default function Background() {
  return (
    <div className="bg-canvas" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 8], fov: 60 }}
        gl={{ alpha: true, antialias: false }}
        frameloop={reduce ? 'demand' : 'always'}
      >
        <Stars />
      </Canvas>
    </div>
  )
}