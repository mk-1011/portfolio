"use client"
import { useRef, Suspense } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Environment, ContactShadows } from "@react-three/drei"
import * as THREE from "three"

function Pup() {
  const groupRef  = useRef<THREE.Group>(null!)
  const tailRef   = useRef<THREE.Mesh>(null!)
  const headRef   = useRef<THREE.Group>(null!)
  const timeRef   = useRef(0)

  useFrame((_, delta) => {
    timeRef.current += delta
    groupRef.current.position.y = Math.sin(timeRef.current * 1.4) * 0.04
    if (tailRef.current) {
      tailRef.current.rotation.z = Math.sin(timeRef.current * 7) * 0.45
    }
    if (headRef.current) {
      headRef.current.rotation.y = Math.sin(timeRef.current * 0.8) * 0.12
    }
  })

  const tan    = "#c6893f"
  const dark   = "#7b4a22"
  const black  = "#111111"
  const white  = "#f0ede8"

  return (
    <group ref={groupRef} position={[0, -0.35, 0]}>
      {/* Body */}
      <mesh position={[0, 0.28, 0]} castShadow>
        <capsuleGeometry args={[0.21, 0.38, 8, 16]} />
        <meshStandardMaterial color={tan} roughness={0.85} />
      </mesh>

      {/* Head group (for rotation) */}
      <group ref={headRef} position={[0.05, 0.78, 0.1]}>
        <mesh castShadow>
          <sphereGeometry args={[0.21, 16, 16]} />
          <meshStandardMaterial color={tan} roughness={0.85} />
        </mesh>

        {/* Snout */}
        <mesh position={[0, -0.05, 0.17]} castShadow>
          <sphereGeometry args={[0.1, 12, 12]} />
          <meshStandardMaterial color={dark} roughness={0.9} />
        </mesh>

        {/* Nose */}
        <mesh position={[0, -0.02, 0.27]}>
          <sphereGeometry args={[0.045, 8, 8]} />
          <meshStandardMaterial color={black} roughness={0.4} metalness={0.3} />
        </mesh>

        {/* Eyes */}
        {[-0.09, 0.09].map((x, i) => (
          <group key={i}>
            <mesh position={[x, 0.06, 0.18]}>
              <sphereGeometry args={[0.038, 8, 8]} />
              <meshStandardMaterial color={white} roughness={0.3} />
            </mesh>
            <mesh position={[x, 0.06, 0.215]}>
              <sphereGeometry args={[0.024, 8, 8]} />
              <meshStandardMaterial color={black} roughness={0.2} metalness={0.5} />
            </mesh>
          </group>
        ))}

        {/* Ears */}
        {([-1, 1] as const).map((side, i) => (
          <mesh
            key={i}
            position={[side * 0.17, 0.13, -0.04]}
            rotation={[0.15, 0, side * 0.45]}
            castShadow
          >
            <capsuleGeometry args={[0.05, 0.16, 6, 8]} />
            <meshStandardMaterial color={dark} roughness={0.9} />
          </mesh>
        ))}
      </group>

      {/* Legs */}
      {([
        [0.1,  0.01,  0.1 ],
        [-0.1, 0.01,  0.1 ],
        [0.1,  0.01, -0.1 ],
        [-0.1, 0.01, -0.1 ],
      ] as [number, number, number][]).map((pos, i) => (
        <mesh key={i} position={pos} castShadow>
          <capsuleGeometry args={[0.055, 0.22, 6, 8]} />
          <meshStandardMaterial color={i < 2 ? tan : dark} roughness={0.85} />
        </mesh>
      ))}

      {/* Tail */}
      <mesh
        ref={tailRef}
        position={[-0.18, 0.38, -0.24]}
        rotation={[0.6, 0, 0.3]}
      >
        <capsuleGeometry args={[0.04, 0.26, 6, 8]} />
        <meshStandardMaterial color={dark} roughness={0.8} />
      </mesh>
    </group>
  )
}

export default function Pup3D() {
  return (
    <div
      className="w-full max-w-xs h-64 rounded-2xl overflow-hidden"
      style={{ background: "linear-gradient(135deg, #050510, #0a0a20, #08100a)" }}
    >
      <Canvas camera={{ position: [0.3, 0.6, 2.4], fov: 45 }} shadows>
        <ambientLight intensity={0.5} />
        <directionalLight position={[3, 5, 3]} intensity={1.3} castShadow color="#fff8f0" />
        <pointLight position={[-2, 3, 2]} intensity={0.4} color="#fb923c" />
        <Suspense fallback={null}>
          <Pup />
          <ContactShadows position={[0, -0.37, 0]} opacity={0.45} scale={3} blur={2} />
          <Environment preset="sunset" />
        </Suspense>
      </Canvas>
    </div>
  )
}
