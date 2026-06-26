"use client"
import { useRef, useMemo, useEffect } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { Line } from "@react-three/drei"
import * as THREE from "three"

const NODE_COUNT = 70
const CONNECT_DIST = 2.8

function dist(a: number[], b: number[]) {
  return Math.sqrt((a[0]-b[0])**2 + (a[1]-b[1])**2 + (a[2]-b[2])**2)
}

function Graph({ mouse }: { mouse: React.MutableRefObject<[number,number]> }) {
  const groupRef = useRef<THREE.Group>(null!)
  const { camera } = useThree()

  const nodes = useMemo(() =>
    Array.from({ length: NODE_COUNT }, () => [
      (Math.random() - 0.5) * 12,
      (Math.random() - 0.5) * 10,
      (Math.random() - 0.5) * 10,
    ]), [])

  const edges = useMemo(() => {
    const result: [number[], number[]][] = []
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (dist(nodes[i], nodes[j]) < CONNECT_DIST) {
          result.push([nodes[i], nodes[j]])
        }
      }
    }
    return result
  }, [nodes])

  const nodeMat = useMemo(
    () => new THREE.MeshBasicMaterial({ color: 0xe8e8e8 }),
    []
  )
  const accentMat = useMemo(
    () => new THREE.MeshBasicMaterial({ color: 0x666666 }),
    []
  )
  const sphereGeo = useMemo(() => new THREE.SphereGeometry(0.06, 6, 6), [])

  useFrame((_, delta) => {
    if (!groupRef.current) return
    groupRef.current.rotation.y += delta * 0.06
    groupRef.current.rotation.x += delta * 0.02

    camera.position.x += (mouse.current[0] * 2 - camera.position.x) * 0.02
    camera.position.y += (mouse.current[1] * 1 - camera.position.y) * 0.02
    camera.lookAt(0, 0, 0)
  })

  return (
    <group ref={groupRef}>
      {edges.map(([a, b], i) => (
        <Line
          key={i}
          points={[a as [number,number,number], b as [number,number,number]]}
          color="#888888"
          lineWidth={0.5}
          transparent
          opacity={0.18}
        />
      ))}
      {nodes.map((pos, i) => (
        <mesh
          key={i}
          position={pos as [number, number, number]}
          geometry={sphereGeo}
          material={i % 7 === 0 ? accentMat : nodeMat}
        />
      ))}
    </group>
  )
}

export default function NeuralGraph({ className = "" }: { className?: string }) {
  const mouse = useRef<[number, number]>([0, 0])

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current = [
        (e.clientX / window.innerWidth) * 2 - 1,
        -(e.clientY / window.innerHeight) * 2 + 1,
      ]
    }
    window.addEventListener("mousemove", onMove)
    return () => window.removeEventListener("mousemove", onMove)
  }, [])

  return (
    <div className={`absolute inset-0 ${className}`} style={{ opacity: 0.6 }}>
      <Canvas
        camera={{ position: [0, 0, 14], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <Graph mouse={mouse} />
      </Canvas>
    </div>
  )
}
