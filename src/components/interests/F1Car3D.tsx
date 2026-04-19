"use client"
import { useRef, Suspense } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Environment, ContactShadows } from "@react-three/drei"
import * as THREE from "three"

function F1Car() {
  const groupRef = useRef<THREE.Group>(null!)
  const wheelsRef = useRef<THREE.Group>(null!)

  useFrame((_, delta) => {
    groupRef.current.rotation.y += delta * 0.4
    if (wheelsRef.current) {
      wheelsRef.current.children.forEach((w) => { w.rotation.x += delta * 5 })
    }
  })

  const bodyColor = "#cc0000"
  const accentColor = "#ffffff"
  const darkColor = "#111111"
  const carbonColor = "#1a1a1a"

  return (
    <group ref={groupRef} position={[0, -0.3, 0]}>
      {/* Main body — monocoque */}
      <mesh position={[0, 0.18, 0]} castShadow>
        <boxGeometry args={[2.6, 0.22, 0.62]} />
        <meshStandardMaterial color={bodyColor} roughness={0.2} metalness={0.6} />
      </mesh>

      {/* Nose cone — tapered */}
      <mesh position={[1.65, 0.14, 0]} castShadow>
        <boxGeometry args={[0.8, 0.14, 0.36]} />
        <meshStandardMaterial color={bodyColor} roughness={0.2} metalness={0.6} />
      </mesh>
      <mesh position={[2.1, 0.1, 0]}>
        <boxGeometry args={[0.2, 0.08, 0.22]} />
        <meshStandardMaterial color={bodyColor} roughness={0.2} metalness={0.6} />
      </mesh>

      {/* Cockpit / driver cell */}
      <mesh position={[0.1, 0.35, 0]} castShadow>
        <boxGeometry args={[0.9, 0.28, 0.5]} />
        <meshStandardMaterial color={darkColor} roughness={0.4} />
      </mesh>
      {/* Halo */}
      <mesh position={[0.2, 0.52, 0]}>
        <torusGeometry args={[0.3, 0.025, 8, 20, Math.PI]} />
        <meshStandardMaterial color={carbonColor} roughness={0.3} metalness={0.8} />
      </mesh>

      {/* Front wing */}
      <mesh position={[2.0, 0.02, 0]} castShadow>
        <boxGeometry args={[0.28, 0.04, 1.3]} />
        <meshStandardMaterial color={darkColor} roughness={0.3} metalness={0.5} />
      </mesh>
      {/* Front wing endplates */}
      {[-0.65, 0.65].map((z, i) => (
        <mesh key={i} position={[2.0, 0.06, z]}>
          <boxGeometry args={[0.28, 0.12, 0.04]} />
          <meshStandardMaterial color={darkColor} roughness={0.3} />
        </mesh>
      ))}

      {/* Rear wing main plane */}
      <mesh position={[-1.4, 0.55, 0]} castShadow>
        <boxGeometry args={[0.2, 0.06, 1.2]} />
        <meshStandardMaterial color={darkColor} roughness={0.3} metalness={0.5} />
      </mesh>
      {/* Rear wing upper flap */}
      <mesh position={[-1.4, 0.64, 0]}>
        <boxGeometry args={[0.22, 0.04, 1.2]} />
        <meshStandardMaterial color={accentColor} roughness={0.2} />
      </mesh>
      {/* Rear wing endplates */}
      {[-0.6, 0.6].map((z, i) => (
        <mesh key={i} position={[-1.4, 0.55, z]}>
          <boxGeometry args={[0.28, 0.4, 0.04]} />
          <meshStandardMaterial color={carbonColor} roughness={0.3} />
        </mesh>
      ))}
      {/* DRS pillar */}
      <mesh position={[-1.38, 0.3, 0]}>
        <boxGeometry args={[0.04, 0.45, 0.08]} />
        <meshStandardMaterial color={bodyColor} roughness={0.2} metalness={0.6} />
      </mesh>

      {/* Sidepods */}
      {[-1, 1].map((side, i) => (
        <mesh key={i} position={[-0.1, 0.12, side * 0.35]} castShadow>
          <boxGeometry args={[1.2, 0.2, 0.22]} />
          <meshStandardMaterial color={bodyColor} roughness={0.2} metalness={0.6} />
        </mesh>
      ))}

      {/* Diffuser */}
      <mesh position={[-1.25, 0.04, 0]}>
        <boxGeometry args={[0.5, 0.08, 0.7]} />
        <meshStandardMaterial color={carbonColor} roughness={0.4} />
      </mesh>

      {/* Floor strakes */}
      {[-0.2, 0, 0.2].map((z, i) => (
        <mesh key={i} position={[0, -0.01, z]}>
          <boxGeometry args={[2.2, 0.015, 0.015]} />
          <meshStandardMaterial color={carbonColor} roughness={0.5} />
        </mesh>
      ))}

      {/* Wheels */}
      <group ref={wheelsRef}>
        {[
          [1.3, -0.06, 0.56],
          [1.3, -0.06, -0.56],
          [-0.9, -0.06, 0.58],
          [-0.9, -0.06, -0.58],
        ].map((pos, i) => (
          <group key={i} position={pos as [number, number, number]}>
            {/* Tyre */}
            <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
              <cylinderGeometry args={[0.22, 0.22, 0.28, 20]} />
              <meshStandardMaterial color="#1a1a1a" roughness={0.9} />
            </mesh>
            {/* Rim */}
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.14, 0.14, 0.3, 12]} />
              <meshStandardMaterial color="#888" roughness={0.2} metalness={0.9} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  )
}

export default function F1Car3D() {
  return (
    <div className="w-full h-64 sm:h-80 rounded-2xl overflow-hidden"
      style={{ background: "linear-gradient(135deg, #0a0010, #150008, #0a0010)" }}>
      <Canvas camera={{ position: [0, 1.8, 4.5], fov: 45 }} shadows>
        <ambientLight intensity={0.3} />
        <directionalLight position={[5, 8, 5]} intensity={1.5} castShadow color="#ffffff" />
        <directionalLight position={[-5, 2, -2]} intensity={0.6} color="#ff2200" />
        <pointLight position={[0, 3, 0]} intensity={0.4} color="#ff0000" />
        <Suspense fallback={null}>
          <F1Car />
          <ContactShadows position={[0, -0.55, 0]} opacity={0.5} scale={5} blur={2} />
          <Environment preset="night" />
        </Suspense>
      </Canvas>
    </div>
  )
}
