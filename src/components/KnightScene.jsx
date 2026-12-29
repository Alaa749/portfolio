import { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, useTexture } from '@react-three/drei'
import * as THREE from 'three'
import { mouse } from '../mouse'

function Knight() {
  const tex = useTexture(import.meta.env.BASE_URL + 'knight.png')
  tex.magFilter = THREE.NearestFilter
  tex.minFilter = THREE.NearestFilter
  tex.colorSpace = THREE.SRGBColorSpace
  const group = useRef()

  useFrame(() => {
    const g = group.current
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, mouse.x * 0.55, 0.08)
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, -mouse.y * 0.3, 0.08)
  })

  return (
    <Float speed={2.2} floatIntensity={0.7} rotationIntensity={0.08}>
      <group ref={group}>
        <mesh>
          <planeGeometry args={[2.6, 2.6]} />
          <meshBasicMaterial map={tex} transparent alphaTest={0.05} />
        </mesh>
      </group>
    </Float>
  )
}

// Gouden pixelblokjes die om de ridder draaien
function Sparks() {
  const ref = useRef()
  useFrame((_, dt) => {
    ref.current.rotation.z += dt * 0.6
  })
  return (
    <group ref={ref}>
      {Array.from({ length: 6 }, (_, i) => {
        const a = (i / 6) * Math.PI * 2
        return (
          <mesh key={i} position={[Math.cos(a) * 1.6, Math.sin(a) * 1.6, 0]}>
            <boxGeometry args={[0.12, 0.12, 0.12]} />
            <meshBasicMaterial color="#ffc83d" />
          </mesh>
        )
      })}
    </group>
  )
}

export default function KnightScene() {
  return (
    <div className="knight-canvas">
      <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 5], fov: 40 }} gl={{ alpha: true }}>
        <Suspense fallback={null}>
          <Knight />
          <Sparks />
        </Suspense>
      </Canvas>
    </div>
  )
}