import React, { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { motion } from 'framer-motion'

const vertexShader = `
  uniform float uTime, uDpr, uAspect, uActive, uBoost;
  uniform vec2 uMouse;
  attribute float aSize, aSeed, aKind;
  varying float vAlpha, vMix, vHover;

  void main() {
    vec3 p = position;
    p *= 1.0 + sin(uTime * 1.2 + aSeed * 6.283 + p.y * 3.0) * 0.012;
    // beech wala band dheere dheere ghoomta hai
    if (aKind > 0.5 && aKind < 1.5) {
      float a = uTime * 0.25;
      p.xz = mat2(cos(a), -sin(a), sin(a), cos(a)) * p.xz;
    }

    vec4 world = modelMatrix * vec4(p, 1.0);
    vec4 mv = viewMatrix * world;
    vec4 clip = projectionMatrix * mv;

    // cursor ke paas wale particles door hatte hain
    vec2 d = (clip.xy / clip.w - uMouse) * vec2(uAspect, 1.0);
    float force = smoothstep(0.32, 0.0, length(d)) * uActive;
    vec2 dir = normalize(d + 0.0001);
    float jitter = 0.5 + aSeed;
    clip.xy += dir / vec2(uAspect, 1.0) * force * 0.11 * jitter * clip.w;

    // sphere ke kinare zyada chamakte hain
    vec3 n = normalize(mat3(viewMatrix) * mat3(modelMatrix) * p);
    float rim = pow(1.0 - abs(dot(n, normalize(-mv.xyz))), 2.0);
    float side = clamp(0.5 - n.x * 0.6 + n.y * 0.2, 0.0, 1.0);

    vAlpha = aKind < 0.5 ? 0.18 + rim * (0.35 + side) : aKind < 1.5 ? 0.75 : 0.22 * aSeed;
    vMix = aKind > 0.5 && aKind < 1.5 ? clamp(0.55 - p.x * 0.7, 0.0, 1.0) : side;
    vHover = force;

    gl_Position = clip;
    gl_PointSize = max(aSize * 0.68, 1.0) * uDpr * (1.0 + force * 0.8) * (5.0 / -mv.z);
  }
`

const fragmentShader = `
  uniform vec3 uDeep, uGold, uLight;
  uniform float uBoost;
  varying float vAlpha, vMix, vHover;

  void main() {
    float r = length(gl_PointCoord - 0.5);
    if (r > 0.5) discard;
    vec3 color = mix(uDeep, uGold, smoothstep(0.05, 0.55, vMix));
    color = mix(color, uLight, smoothstep(0.6, 1.0, vMix));
    color = mix(color, uLight, vHover * 0.7);
    gl_FragColor = vec4(color, min(1.0, vAlpha * uBoost + vHover * 0.5) * smoothstep(0.5, 0.3, r));
  }
`

function createGeometry(isSmall) {
  const shell = isSmall ? 4500 : 9000
  const band = isSmall ? 1800 : 4000
  const dust = isSmall ? 400 : 900
  const total = shell + band + dust

  const position = new Float32Array(total * 3)
  const size = new Float32Array(total)
  const seed = new Float32Array(total)
  const kind = new Float32Array(total)
  const golden = Math.PI * (3 - Math.sqrt(5))
  const v = new THREE.Vector3()

  for (let i = 0; i < total; i++) {
    if (i < shell) {
      // fibonacci sphere: dots ka even grid
      const y = 1 - (i / (shell - 1)) * 2
      const r = Math.sqrt(1 - y * y)
      v.set(Math.cos(golden * i) * r, y, Math.sin(golden * i) * r)
      size[i] = 1.3 + Math.random() * 0.8
    } else if (i < shell + band) {
      const a = Math.random() * Math.PI * 2
      const r = Math.pow(Math.random(), 0.7) * 0.68
      v.set(Math.cos(a) * r, (Math.random() - 0.5) * 0.3 * (1 - r), Math.sin(a) * r)
      size[i] = 1 + Math.random() * 1.6
      kind[i] = 1
    } else {
      v.randomDirection().multiplyScalar(1.02 + Math.pow(Math.random(), 2) * 0.35)
      size[i] = 1 + Math.random()
      kind[i] = 2
    }
    v.toArray(position, i * 3)
    seed[i] = Math.random()
  }

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(position, 3))
  geometry.setAttribute('aSize', new THREE.BufferAttribute(size, 1))
  geometry.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1))
  geometry.setAttribute('aKind', new THREE.BufferAttribute(kind, 1))
  return geometry
}

const ParticleSphere = ({ isDark }) => {
  const pointsRef = useRef()
  const materialRef = useRef()
  const pointer = useRef({ x: 0, y: 0, active: false })
  const { gl, viewport, size } = useThree()

  const geometry = useMemo(() => createGeometry(window.innerWidth < 768), [])
  useEffect(() => () => geometry.dispose(), [geometry])

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uDpr: { value: 1 },
    uAspect: { value: 1 },
    uActive: { value: 0 },
    uBoost: { value: 1 },
    uMouse: { value: new THREE.Vector2() },
    uDeep: { value: new THREE.Color() },
    uGold: { value: new THREE.Color() },
    uLight: { value: new THREE.Color() },
  }), [])

  // Canvas pe pointer-events none hai, isliye window se cursor/touch padhte hain
  useEffect(() => {
    const move = (e) => {
      const rect = gl.domElement.getBoundingClientRect()
      pointer.current = {
        x: ((e.clientX - rect.left) / rect.width) * 2 - 1,
        y: -((e.clientY - rect.top) / rect.height) * 2 + 1,
        active: true,
      }
    }
    const leave = () => { pointer.current.active = false }
    const up = (e) => { if (e.pointerType !== 'mouse') leave() }

    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerdown', move, { passive: true })
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', leave)
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', leave)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [gl])

  useFrame((state, delta) => {
    const material = materialRef.current
    const points = pointsRef.current
    if (!material || !points) return
    const u = material.uniforms
    const { x, y, active } = pointer.current
    const ease = 1 - Math.pow(0.001, delta)

    u.uTime.value += delta
    u.uDpr.value = gl.getPixelRatio()
    u.uAspect.value = size.width / size.height
    u.uMouse.value.x += (x - u.uMouse.value.x) * ease
    u.uMouse.value.y += (y - u.uMouse.value.y) * ease
    u.uActive.value += ((active ? 1 : 0) - u.uActive.value) * ease

    u.uBoost.value = isDark ? 1.15 : 1.35
    u.uDeep.value.set(isDark ? '#c2410c' : '#1e1b4b')
    u.uGold.value.set(isDark ? '#ffb020' : '#4f46e5')
    u.uLight.value.set(isDark ? '#fff6c2' : '#8b5cf6')

    points.rotation.x = THREE.MathUtils.lerp(points.rotation.x, active ? -y * 0.3 : 0, 0.05)
    points.rotation.y = THREE.MathUtils.lerp(points.rotation.y, active ? x * 0.5 : 0, 0.05)
  })

  // Mobile: sphere upar aur chhota, text neeche
  const portrait = viewport.width < viewport.height
  const scale = portrait
    ? Math.min(viewport.width * 0.4, viewport.height * 0.21)
    : Math.min(viewport.height * 0.29, viewport.width * 0.3)
  const y = viewport.height * (portrait ? 0.2 : 0.1)

  return (
    <group position={[0, y, 0]} scale={scale}>
      <points ref={pointsRef} geometry={geometry}>
        <shaderMaterial
          ref={materialRef}
          uniforms={uniforms}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          blending={isDark ? THREE.AdditiveBlending : THREE.NormalBlending}
          transparent
          depthWrite={false}
        />
      </points>
    </group>
  )
}

// Wrapper to animate from Right side
const Hero3D = ({ isDark }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 150 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
      className="absolute inset-0 z-0 pointer-events-none"
    >
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }} dpr={[1, 2]} frameloop="always">
        <ParticleSphere isDark={isDark} />
      </Canvas>
    </motion.div>
  )
}

export default Hero3D
