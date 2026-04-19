"use client"
import { useRef, Suspense } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Environment, ContactShadows } from "@react-three/drei"
import * as THREE from "three"

function Tree() {
  const treeRef   = useRef<THREE.Group>(null!)
  const leavesRef = useRef<THREE.Group>(null!)
  const timeRef   = useRef(0)

  useFrame((_, delta) => {
    timeRef.current += delta
    // Gentle trunk sway
    treeRef.current.rotation.z   = Math.sin(timeRef.current * 0.7) * 0.018
    // Leaves sway a bit more
    leavesRef.current.rotation.z = Math.sin(timeRef.current * 0.9 + 0.4) * 0.025
  })

  const trunk   = "#5c3316"
  const dark    = "#3d2009"
  const leaf1   = "#166534"
  const leaf2   = "#16a34a"
  const leaf3   = "#22c55e"

  return (
    <group ref={treeRef} position={[0, -0.6, 0]}>
      {/* Root bumps */}
      {([-0.14, 0.14] as const).map((x, i) => (
        <mesh key={i} position={[x, 0.05, 0]} rotation={[0, 0, x > 0 ? 0.5 : -0.5]}>
          <capsuleGeometry args={[0.04, 0.18, 6, 8]} />
          <meshStandardMaterial color={dark} roughness={0.95} />
        </mesh>
      ))}

      {/* Main trunk */}
      <mesh position={[0, 0.42, 0]} castShadow>
        <cylinderGeometry args={[0.07, 0.12, 0.88, 8]} />
        <meshStandardMaterial color={trunk} roughness={0.92} />
      </mesh>

      {/* Branch left */}
      <mesh position={[-0.14, 0.74, 0]} rotation={[0, 0, 0.6]} castShadow>
        <cylinderGeometry args={[0.03, 0.05, 0.3, 6]} />
        <meshStandardMaterial color={trunk} roughness={0.9} />
      </mesh>
      {/* Branch right */}
      <mesh position={[0.12, 0.8, 0]} rotation={[0, 0, -0.5]} castShadow>
        <cylinderGeometry args={[0.03, 0.05, 0.28, 6]} />
        <meshStandardMaterial color={trunk} roughness={0.9} />
      </mesh>

      {/* Foliage — three cone layers */}
      <group ref={leavesRef}>
        <mesh position={[0, 1.0, 0]} castShadow>
          <coneGeometry args={[0.58, 0.52, 9]} />
          <meshStandardMaterial color={leaf1} roughness={0.82} />
        </mesh>
        <mesh position={[0, 1.35, 0]} castShadow>
          <coneGeometry args={[0.44, 0.46, 9]} />
          <meshStandardMaterial color={leaf2} roughness={0.8} />
        </mesh>
        <mesh position={[0, 1.64, 0]} castShadow>
          <coneGeometry args={[0.3, 0.42, 9]} />
          <meshStandardMaterial color={leaf3} roughness={0.78} />
        </mesh>
        {/* Tip */}
        <mesh position={[0, 1.9, 0]}>
          <coneGeometry args={[0.12, 0.26, 7]} />
          <meshStandardMaterial color={leaf3} roughness={0.75} />
        </mesh>
      </group>
    </group>
  )
}

export default function Tree3D() {
  return (
    <div
      className="w-full max-w-xs h-64 rounded-2xl overflow-hidden"
      style={{ background: "linear-gradient(135deg, #020d07, #041812, #020a05)" }}
    >
      <Canvas camera={{ position: [0, 0.8, 3.2], fov: 44 }} shadows>
        <ambientLight intensity={0.35} />
        <directionalLight position={[4, 8, 4]} intensity={1.4} castShadow color="#d4f5e0" />
        <pointLight position={[-3, 4, 2]} intensity={0.4} color="#4ade80" />
        <Suspense fallback={null}>
          <Tree />
          <ContactShadows position={[0, -0.6, 0]} opacity={0.4} scale={3.5} blur={2} />
          <Environment preset="forest" />
        </Suspense>
      </Canvas>
    </div>
  )
}
