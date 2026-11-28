import React, { useRef, useState, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float, Sphere, MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'
import { motion } from 'framer-motion'

const LiquidObject = ({ isDark }) => {
  const meshRef = useRef()
  
  useFrame((state) => {
    if (!meshRef.current) return
    const targetX = state.pointer.x * 0.6
    const targetY = state.pointer.y * 0.6
    
    meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, targetX, 0.05)
    meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, targetY, 0.05)
  })

  const highlightColor = isDark ? "#C6F36B" : "#4D681B"
  
  return (
    <Float speed={3} rotationIntensity={0.8} floatIntensity={2}>
      <Sphere ref={meshRef} args={[1, 64, 64]} scale={1.5}>
        <MeshDistortMaterial 
          color={isDark ? "#e5e5e5" : "#ffffff"}
          envMapIntensity={2}
          clearcoat={1}
          clearcoatRoughness={0.1}
          metalness={0.9}
          roughness={0.1}
          distort={0.6} // High Liquid effect
          speed={4}     // Fast liquid movement
          transparent
          opacity={0.8}
        />
      </Sphere>

      <ambientLight intensity={isDark ? 0.5 : 1} />
      <directionalLight position={[5, 5, 5]} intensity={2} />
      <pointLight position={[-5, 2, 2]} color={highlightColor} intensity={isDark ? 5 : 2} distance={10} />
      <pointLight position={[2, -3, -2]} color={highlightColor} intensity={isDark ? 3 : 1.5} distance={10} />
    </Float>
  )
}

// Wrapper to animate from Right side
const Hero3D = ({ isDark }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 150 }} // Right side se start hoga
      animate={{ opacity: 1, x: 0 }}    // Center me aayega
      transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
      className="absolute inset-0 z-0 pointer-events-none opacity-80"
    >
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }} frameloop="always">
        <React.Suspense fallback={null}>
          <LiquidObject isDark={isDark} />
          <Environment preset="city" />
        </React.Suspense>
      </Canvas>
    </motion.div>
  )
}

export default Hero3D