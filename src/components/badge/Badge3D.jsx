import * as THREE from 'three'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, extend, useFrame, useThree } from '@react-three/fiber'
import { BallCollider, CuboidCollider, Physics, RigidBody, useRopeJoint, useSphericalJoint } from '@react-three/rapier'
import { MeshLineGeometry, MeshLineMaterial } from 'meshline'
import foto from '../../assets/foto.jpg'
import { profile } from '../../data/profile'
import { CARD_PX, drawBack, drawBand, drawFront } from './cardTexture'

extend({ MeshLineGeometry, MeshLineMaterial })

const CARD_W = 1.6
const CARD_H = 2.25

function createTextures() {
  const make = (w, h) => {
    const canvas = document.createElement('canvas')
    canvas.width = w
    canvas.height = h
    const tex = new THREE.CanvasTexture(canvas)
    tex.colorSpace = THREE.SRGBColorSpace
    tex.anisotropy = 8
    return { canvas, tex }
  }
  const textures = { front: make(CARD_PX.w, CARD_PX.h), back: make(CARD_PX.w, CARD_PX.h), band: make(1024, 64) }
  textures.band.tex.wrapS = textures.band.tex.wrapT = THREE.RepeatWrapping
  return textures
}

function paintTextures(textures, photo) {
  drawFront(textures.front.canvas, {
    photo,
    name: profile.shortName,
    role: profile.role,
    label: 'PORTFOLIO',
  })
  drawBack(textures.back.canvas, { initials: profile.initials, location: profile.location })
  drawBand(textures.band.canvas, `${profile.shortName.toUpperCase()}  ·  IA  ·  DADOS  ·  FULL STACK  ·  `)
  Object.values(textures).forEach(({ tex }) => {
    tex.needsUpdate = true
  })
}

function disposeTextures(textures) {
  Object.values(textures).forEach(({ tex }) => tex.dispose())
}

/** Gera as texturas (frente, verso e fita) depois que fontes e foto carregam. */
function useBadgeTextures() {
  const [textures] = useState(createTextures)

  useEffect(() => {
    let cancelled = false
    const photo = new Image()
    photo.src = foto
    const fonts = document.fonts?.ready ?? Promise.resolve()
    Promise.all([fonts, photo.decode().catch(() => null)]).then(() => {
      if (!cancelled) paintTextures(textures, photo.naturalWidth ? photo : null)
    })
    return () => {
      cancelled = true
    }
  }, [textures])

  useEffect(() => () => disposeTextures(textures), [textures])

  return textures
}

function Band({ maxSpeed = 50, minSpeed = 10 }) {
  const band = useRef()
  const fixed = useRef()
  const j1 = useRef()
  const j2 = useRef()
  const j3 = useRef()
  const card = useRef()
  const { size } = useThree()
  const textures = useBadgeTextures()

  const [vec] = useState(() => new THREE.Vector3())
  const [ang] = useState(() => new THREE.Vector3())
  const [rot] = useState(() => new THREE.Vector3())
  const [dir] = useState(() => new THREE.Vector3())
  const [curve] = useState(() => {
    const c = new THREE.CatmullRomCurve3([new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()])
    c.curveType = 'chordal'
    return c
  })
  const [dragged, drag] = useState(false)
  const [hovered, hover] = useState(false)

  // Amortecimento alto: o crachá para de balançar rápido depois de solto.
  const segment = { type: 'dynamic', canSleep: true, colliders: false, angularDamping: 4, linearDamping: 4 }
  const cardDamping = { angularDamping: 8, linearDamping: 3 }
  useRopeJoint(fixed, j1, [[0, 0, 0], [0, 0, 0], 1])
  useRopeJoint(j1, j2, [[0, 0, 0], [0, 0, 0], 1])
  useRopeJoint(j2, j3, [[0, 0, 0], [0, 0, 0], 1])
  useSphericalJoint(j3, card, [[0, 0, 0], [0, CARD_H / 2 - 0.02, 0]])

  useEffect(() => {
    if (!hovered) return
    document.body.style.cursor = dragged ? 'grabbing' : 'grab'
    return () => {
      document.body.style.cursor = 'auto'
    }
  }, [hovered, dragged])

  useFrame((state, delta) => {
    if (dragged) {
      vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera)
      dir.copy(vec).sub(state.camera.position).normalize()
      vec.add(dir.multiplyScalar(state.camera.position.length()))
      ;[card, j1, j2, j3, fixed].forEach((ref) => ref.current?.wakeUp())
      card.current?.setNextKinematicTranslation({ x: vec.x - dragged.x, y: vec.y - dragged.y, z: vec.z - dragged.z })
    }
    if (!fixed.current || !band.current) return
    // suaviza os pontos intermediários para a fita não tremer
    ;[j1, j2].forEach((ref) => {
      if (!ref.current.lerped) ref.current.lerped = new THREE.Vector3().copy(ref.current.translation())
      const distance = Math.max(0.1, Math.min(1, ref.current.lerped.distanceTo(ref.current.translation())))
      ref.current.lerped.lerp(ref.current.translation(), delta * (minSpeed + distance * (maxSpeed - minSpeed)))
    })
    curve.points[0].copy(j3.current.translation())
    curve.points[1].copy(j2.current.lerped)
    curve.points[2].copy(j1.current.lerped)
    curve.points[3].copy(fixed.current.translation())
    band.current.geometry.setPoints(curve.getPoints(32))
    // volta devagar a ficar de frente para a câmera, sem girar para lá e para cá
    ang.copy(card.current.angvel())
    rot.copy(card.current.rotation())
    card.current.setAngvel({ x: ang.x * 0.9, y: ang.y * 0.9 - rot.y * 0.12, z: ang.z * 0.9 })
  })

  const onPointerDown = (e) => {
    e.target.setPointerCapture(e.pointerId)
    drag(new THREE.Vector3().copy(e.point).sub(vec.copy(card.current.translation())))
  }
  const onPointerUp = (e) => {
    e.target.releasePointerCapture(e.pointerId)
    drag(false)
  }

  const bandMaterialProps = useMemo(
    () => ({ color: 'white', depthTest: false, useMap: true, map: textures.band.tex, repeat: [-2, 1], lineWidth: 0.9 }),
    [textures],
  )

  return (
    <>
      <group position={[0, 4, 0]}>
        <RigidBody ref={fixed} {...segment} type="fixed" />
        <RigidBody position={[0, -1, 0]} ref={j1} {...segment}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[0, -2, 0]} ref={j2} {...segment}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[0, -3, 0]} ref={j3} {...segment}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody
          position={[0, -3 - (CARD_H / 2 - 0.02), 0]}
          ref={card}
          {...segment}
          {...cardDamping}
          type={dragged ? 'kinematicPosition' : 'dynamic'}
        >
          <CuboidCollider args={[CARD_W / 2, CARD_H / 2, 0.02]} />
          <group
            onPointerOver={() => hover(true)}
            onPointerOut={() => hover(false)}
            onPointerUp={onPointerUp}
            onPointerDown={onPointerDown}
          >
            {/* corpo do crachá */}
            <mesh>
              <boxGeometry args={[CARD_W, CARD_H, 0.03]} />
              <meshStandardMaterial color="#0d1633" roughness={0.6} metalness={0.2} />
            </mesh>
            <mesh position={[0, 0, 0.0155]}>
              <planeGeometry args={[CARD_W, CARD_H]} />
              <meshBasicMaterial map={textures.front.tex} transparent toneMapped={false} />
            </mesh>
            <mesh position={[0, 0, -0.0155]} rotation={[0, Math.PI, 0]}>
              <planeGeometry args={[CARD_W, CARD_H]} />
              <meshBasicMaterial map={textures.back.tex} transparent toneMapped={false} />
            </mesh>
            {/* presilha metálica */}
            <mesh position={[0, CARD_H / 2 + 0.02, 0]}>
              <boxGeometry args={[0.36, 0.12, 0.06]} />
              <meshStandardMaterial color="#b8c2d6" roughness={0.3} metalness={0.9} />
            </mesh>
          </group>
        </RigidBody>
      </group>
      <mesh ref={band}>
        <meshLineGeometry />
        <meshLineMaterial resolution={[size.width, size.height]} {...bandMaterialProps} />
      </mesh>
    </>
  )
}

/**
 * Crachá 3D pendurado por uma fita, com física (arraste com o mouse).
 * Carregado só sob demanda (React.lazy) e pausado quando sai da tela.
 */
export default function Badge3D({ label }) {
  const wrapper = useRef(null)
  const [inView, setInView] = useState(true)
  const [canvasEl, setCanvasEl] = useState(null)
  const [contextLost, setContextLost] = useState(false)

  useEffect(() => {
    const el = wrapper.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting))
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // A perda do contexto WebGL não lança exceção nenhuma: o canvas só fica vazio.
  // O listener marca o estado e o erro é lançado no render, onde o Fallback3D
  // (error boundary em Badge.jsx) consegue capturá-lo e mostrar o crachá estático.
  useEffect(() => {
    if (!canvasEl) return
    const onLost = (event) => {
      event.preventDefault()
      setContextLost(true)
    }
    canvasEl.addEventListener('webglcontextlost', onLost)
    return () => canvasEl.removeEventListener('webglcontextlost', onLost)
  }, [canvasEl])

  if (contextLost) throw new Error('Contexto WebGL perdido')

  return (
    <div ref={wrapper} role="img" aria-label={label} className="relative h-[40rem] w-[min(36rem,40vw)] shrink-0 touch-none">
      <Canvas
        camera={{ position: [0, 0, 13], fov: 25 }}
        dpr={[1, 1.75]}
        gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
        frameloop={inView ? 'always' : 'never'}
        onCreated={({ gl }) => setCanvasEl(gl.domElement)}
      >
        <ambientLight intensity={1.2} />
        <directionalLight position={[3, 5, 5]} intensity={2} />
        <directionalLight position={[-4, -2, 3]} intensity={0.6} color="#a78bfa" />
        <Physics gravity={[0, -28, 0]} timeStep={1 / 60} interpolate paused={!inView}>
          <Band />
        </Physics>
      </Canvas>
    </div>
  )
}
