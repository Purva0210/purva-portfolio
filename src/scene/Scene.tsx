import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'
import t0 from '../assets/t0.png'
import t1 from '../assets/t1.png'
import t2 from '../assets/t2.png'
import t3 from '../assets/t3.png'
import t4 from '../assets/t4.png'
import faceImg from '../assets/face.jpg'
import vigImg from '../assets/vig.png'

// Scene constants (same idea as the original repo: tweak the numbers here).
// Stand-in for me.glb: her 360° views (hero) + the sticker close-up (timeline).
const FACE_W = 13
const FACE_H = (FACE_W * 1300) / 1209
const TURN_H = 12
const TURN_W = (TURN_H * 320) / 510
const DAMP = 3.6
const at = (px: number, py: number) => [(px / 100 - 0.5) * FACE_W, (0.5 - py / 100) * FACE_H]

// One camera anchor per résumé entry, same order as FOCUS_POINTS / Resume.tsx:
// education → eyes, UniConverge → UCT sticker, Zetheta → Z, Cyber Secured India → CSI, projects → wide face view
const ANCHORS: Record<string, { p: number[]; z: number }> = {
  about: { p: at(50, 34), z: 9 },
  edu1: { p: at(50, 30), z: 7 },
  edu2: { p: at(50, 36), z: 7.5 },
  edu3: { p: at(50, 42), z: 7 },
  skills: { p: at(54, 50), z: 6 },
  uct: { p: at(39.3, 39.5), z: 4.8 },
  z: { p: at(50.2, 44.8), z: 4.8 },
  csi: { p: at(36.8, 34.1), z: 4.8 },
  projects: { p: at(50, 38), z: 8.5 },
  projects2: { p: at(52, 42), z: 8 },
  contact: { p: at(50, 36), z: 9 },
}
type Pose = { x: number; y: number; z: number; s: number }
const HERO: Pose = { x: 0, y: 0, z: 19, s: 0 }
const WORKS: Pose = { x: 0, y: -0.4, z: 17, s: 0 }

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

export default function Scene() {
  const { camera, size } = useThree()
  const tex = useTexture([t0, t1, t2, t3, t4]) as THREE.Texture[]
  const [face, vig] = useTexture([faceImg, vigImg]) as THREE.Texture[]
  const turnMesh = useRef<THREE.Mesh>(null!)
  const turnMat = useRef<THREE.MeshBasicMaterial>(null!)
  const faceMesh = useRef<THREE.Mesh>(null!)
  const faceMat = useRef<THREE.MeshBasicMaterial>(null!)
  const mouse = useRef({ x: 0, y: 0 })
  const cur = useRef({ x: 0, y: 0, z: 19 })
  const shown = useRef(-99)

  useMemo(() => {
    ;[...tex, face].forEach((t) => {
      t.colorSpace = THREE.SRGBColorSpace
      t.anisotropy = 8
    })
  }, [tex, face])

  const glow = useMemo(() => {
    const c = document.createElement('canvas')
    c.width = c.height = 256
    const g = c.getContext('2d')!
    const r = g.createRadialGradient(128, 118, 8, 128, 128, 128)
    r.addColorStop(0, '#5a4466')
    r.addColorStop(0.45, '#241d33')
    r.addColorStop(1, '#0a0e16')
    g.fillStyle = r
    g.fillRect(0, 0, 256, 256)
    const t = new THREE.CanvasTexture(c)
    t.colorSpace = THREE.SRGBColorSpace
    return t
  }, [])

  useEffect(() => {
    const mv = (e: PointerEvent) => {
      mouse.current.x = (e.clientX / innerWidth) * 2 - 1
      mouse.current.y = -((e.clientY / innerHeight) * 2 - 1)
    }
    addEventListener('pointermove', mv)
    return () => removeEventListener('pointermove', mv)
  }, [])

  useFrame((state, dt) => {
    const vh = innerHeight
    const sy = scrollY
    const m = sy + vh * 0.5
    const cam = camera as THREE.PerspectiveCamera

    // key poses along the page: hero → each résumé entry → works
    const items: { y: number; pose: Pose }[] = []
    document.querySelectorAll<HTMLElement>('[data-anchor]').forEach((el) => {
      const an = ANCHORS[el.dataset.anchor || '']
      if (!an) return
      const r = el.getBoundingClientRect()
      items.push({ y: sy + r.top + r.height * 0.35, pose: { x: an.p[0], y: an.p[1], z: an.z, s: -0.2 } })
    })
    const wk = document.querySelector('.works') as HTMLElement | null
    if (wk) items.push({ y: sy + wk.getBoundingClientRect().top + vh * 0.2, pose: WORKS })
    items.sort((p, q) => p.y - q.y)
    const keys: number[] = [vh * 0.5]
    const poses: Pose[] = [HERO]
    items.forEach((it) => {
      keys.push(Math.max(keys[keys.length - 1] + 1, it.y))
      poses.push(it.pose)
    })
    let j = 0
    while (j < keys.length - 2 && m >= keys[j + 1]) j++
    const A = poses[j]
    const B = poses[Math.min(j + 1, poses.length - 1)]
    const t = keys.length > 1 ? smooth(0.2, 0.8, (m - keys[j]) / (keys[j + 1] - keys[j])) : 0
    const L = (a: number, b: number) => a + (b - a) * t
    const aspect = size.width / size.height
    const z = L(A.z, B.z)
    const visW = 2 * z * Math.tan((cam.fov * Math.PI) / 360) * aspect
    const tx = L(A.x, B.x) - (aspect > 0.95 ? L(A.s, B.s) * visW : 0)
    const ty = L(A.y, B.y)
    const c = cur.current
    c.x = THREE.MathUtils.damp(c.x, tx, DAMP, dt)
    c.y = THREE.MathUtils.damp(c.y, ty, DAMP, dt)
    c.z = THREE.MathUtils.damp(c.z, z, DAMP, dt)
    cam.position.set(c.x + mouse.current.x * 0.3, c.y + mouse.current.y * 0.18, c.z)
    cam.lookAt(c.x, c.y, 0)

    // hero: her 360° views follow the cursor, then she turns right round as you scroll
    const turnOp = 1 - smooth(vh * 0.2, vh * 0.85, sy)
    const spin = smooth(vh * 0.05, vh * 0.8, sy) * 4
    const s = Math.max(-4, Math.min(4, -mouse.current.x * 2 * (1 - spin / 4) + spin))
    const idx = Math.min(4, Math.round(Math.abs(s)))
    if (shown.current !== idx) {
      turnMat.current.map = tex[idx]
      turnMat.current.needsUpdate = true
      shown.current = idx
    }
    turnMesh.current.scale.x = s < 0 ? -1 : 1
    turnMesh.current.position.y = Math.sin(state.clock.elapsedTime * 1.2) * 0.06
    turnMat.current.opacity = turnOp
    turnMesh.current.visible = turnOp > 0.01

    // sticker close-up: fades in as the camera leaves the hero, tilts a little with the cursor
    const fo = smooth(vh * 0.45, vh * 1.0, sy)
    faceMat.current.opacity = fo
    faceMesh.current.visible = fo > 0.01
    faceMesh.current.rotation.y = mouse.current.x * 0.05
    faceMesh.current.rotation.x = -mouse.current.y * 0.03
  })

  return (
    <>
      <mesh position={[0, 0, -8]}>
        <planeGeometry args={[110, 70]} />
        <meshBasicMaterial map={glow} toneMapped={false} />
      </mesh>
      <mesh ref={faceMesh} visible={false}>
        <planeGeometry args={[FACE_W, FACE_H]} />
        <meshBasicMaterial ref={faceMat} map={face} alphaMap={vig} transparent opacity={0} toneMapped={false} depthWrite={false} />
      </mesh>
      <mesh ref={turnMesh} position={[0, 0, 0.5]}>
        <planeGeometry args={[TURN_W, TURN_H]} />
        <meshBasicMaterial ref={turnMat} map={tex[0]} transparent toneMapped={false} depthWrite={false} />
      </mesh>
    </>
  )
}
