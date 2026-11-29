// "On board" 3D scene: where DRUMS sits on the ship and how its cables run.
// Units: metres. Illustrative layout, not a ship arrangement drawing.
import { createContext, useContext, useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import { PlateAssembly, CabinetAssembly } from './Scene.jsx'
import { models } from '../data/model.js'

const COL = { rs485: '#f2b705', power: '#e5484d', eth: '#2f8ff0', vessel: '#b07cff', hi: '#19d3ff' }

// ---------------------------------------------------------------- labels (sprites, so they show in the poster PNG)
function makeLabel(title, sub, accent) {
  const c = document.createElement('canvas'), x = c.getContext('2d')
  const f1 = '700 44px Inter, Segoe UI, Arial', f2 = '400 30px Inter, Segoe UI, Arial'
  x.font = f1; let w = x.measureText(title).width
  if (sub) { x.font = f2; w = Math.max(w, x.measureText(sub).width) }
  c.width = Math.ceil(w + 48); c.height = sub ? 118 : 74
  x.fillStyle = 'rgba(8,17,27,0.9)'; x.strokeStyle = accent || '#19d3ff'; x.lineWidth = 4
  x.beginPath(); x.roundRect(2, 2, c.width - 4, c.height - 4, 14); x.fill(); x.stroke()
  x.fillStyle = '#ffffff'; x.font = f1; x.textBaseline = 'top'; x.fillText(title, 24, 14)
  if (sub) { x.fillStyle = '#9fb3c8'; x.font = f2; x.fillText(sub, 24, 70) }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4
  return { t, aspect: c.width / c.height }
}
const LabelScale = createContext(1)
function Label({ pos, title, sub, h: h0 = 0.32, accent }) {
  const h = h0 * useContext(LabelScale)
  const { t, aspect } = useMemo(() => makeLabel(title, sub, accent), [title, sub, accent])
  const hh = sub ? h * 1.5 : h
  return (
    <sprite position={pos} scale={[hh * aspect, hh, 1]} renderOrder={10}>
      <spriteMaterial map={t} depthTest={false} transparent />
    </sprite>
  )
}

const Box = ({ p, s, c, r = 0.7, m = 0.1, o, ...rest }) => (
  <mesh position={p} castShadow receiveShadow {...rest}>
    <boxGeometry args={s} />
    <meshStandardMaterial color={c} roughness={r} metalness={m} transparent={o !== undefined} opacity={o ?? 1} />
  </mesh>
)
const Cyl = ({ p, r, l, c, rot = [0, 0, 0] }) => (
  <mesh position={p} rotation={rot} castShadow>
    <cylinderGeometry args={[r, r, l, 28]} />
    <meshStandardMaterial color={c} roughness={0.55} metalness={0.2} />
  </mesh>
)

// ---------------------------------------------------------------- equipment
function Genset({ x, z, n, ecuSub = 'RS-422 Modbus RTU' }) {
  const blue = '#9cc9de', dark = '#6f8796'
  return (
    <group position={[x, 0, z]}>
      <Box p={[0, 0.18, 0]} s={[1.9, 0.36, 5.4]} c={dark} />
      <Box p={[0, 0.62, -0.75]} s={[1.5, 0.55, 3.2]} c={blue} />
      <Box p={[0, 1.2, -0.75]} s={[1.25, 0.7, 3.0]} c={blue} />
      {[0, 1, 2, 3, 4, 5].map((i) => <Box key={i} p={[0, 1.68, -2.0 + i * 0.5]} s={[0.8, 0.26, 0.42]} c="#b9dcea" />)}
      <Cyl p={[0, 1.9, -2.55]} r={0.34} l={0.7} c="#c5ccd2" rot={[0, 0, Math.PI / 2]} />
      <Cyl p={[0, 2.55, -2.55]} r={0.2} l={1.0} c="#a9b1b8" />
      <Cyl p={[0, 1.05, 1.65]} r={0.78} l={1.7} c="#a6cfe0" rot={[Math.PI / 2, 0, 0]} />
      <Box p={[0, 1.95, 1.65]} s={[0.55, 0.3, 0.6]} c="#8db8cc" />
      {/* engine control unit (ECU) */}
      <Box p={[0.78, 1.35, 0.35]} s={[0.12, 0.42, 0.36]} c="#d5d8dc" />
      <Label pos={[0, 3.35, -0.4]} title={`DG#${n}`} h={0.3} />
      <Label pos={[1.35, 1.95, 0.35]} title={`ECU ${n}`} sub={ecuSub} h={0.2} accent="#f2b705" />
    </group>
  )
}

// ---------------------------------------------------------------- cables
// every cable uses the same size as the EAD power cables (6 mm radius); a wider invisible tube keeps them easy to hover and click
const CABLE_R = 0.006, HIT_R = 0.035
function CableTube({ c, state }) {
  const { hover, sel, focus, setHover, setSel } = state
  const [geo, hit] = useMemo(() => {
    const path = new THREE.CurvePath()
    const pts = c.pts.map((p) => new THREE.Vector3(...p))
    for (let i = 0; i < pts.length - 1; i++) path.add(new THREE.LineCurve3(pts[i], pts[i + 1]))
    return [new THREE.TubeGeometry(path, pts.length * 24, CABLE_R, 10, false), new THREE.TubeGeometry(path, pts.length * 8, HIT_R, 6, false)]
  }, [c])
  const on = hover === c.id || sel === c.id
  const inFocus = focus === 'all' || focus.includes(c.id)
  return (
    <group>
      <mesh geometry={geo}>
        <meshStandardMaterial color={on ? COL.hi : COL[c.cat]} emissive={on ? COL.hi : COL[c.cat]} emissiveIntensity={on ? 0.7 : inFocus ? 0.25 : 0}
          transparent opacity={inFocus || on ? 1 : 0.18} roughness={0.5} />
      </mesh>
      <mesh geometry={hit}
        onPointerOver={(e) => { e.stopPropagation(); setHover(c.id); document.body.style.cursor = 'pointer' }}
        onPointerOut={() => { setHover(null); document.body.style.cursor = '' }}
        onClick={(e) => { e.stopPropagation(); setSel(sel === c.id ? null : c.id) }}>
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
    </group>
  )
}
function Tray({ a, b, w = 0.42 }) {
  const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2])
  const len = d.length(), mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]
  const alongX = Math.abs(d.x) > Math.abs(d.z)
  return (
    <group position={mid}>
      <Box p={[0, 0, 0]} s={alongX ? [len, 0.02, w] : [w, 0.02, len]} c="#7d8a96" m={0.5} r={0.4} />
      <Box p={alongX ? [0, 0.05, w / 2] : [w / 2, 0.05, 0]} s={alongX ? [len, 0.1, 0.02] : [0.02, 0.1, len]} c="#7d8a96" m={0.5} r={0.4} />
      <Box p={alongX ? [0, 0.05, -w / 2] : [-w / 2, 0.05, 0]} s={alongX ? [len, 0.1, 0.02] : [0.02, 0.1, len]} c="#7d8a96" m={0.5} r={0.4} />
    </group>
  )
}

// ---------------------------------------------------------------- layouts
function edaLayout(n) {
  const tot = n + 4, cabZ = 4.0, cabX = -1.825, entry = (k) => [cabX + 0.02, 1.29, cabZ - 0.15 + k * (0.3 / (tot - 1))]
  // trunk: tray along z at x=-1.6 (y 3.2) from the engine room into the ECR, down the wall at z=3.55
  const dxk = (k) => -1.75 + k * 0.025
  const down = (k, y) => [[dxk(k), y, 3.55], [dxk(k), 1.12, 3.55], [dxk(k), 1.12, entry(k)[2]], entry(k)]
  const engX = engXs(n), engZ = ENG_Z
  const cables = engX.map((x, i) => {
    const jb = [x + 0.85, 1.35, engZ + 0.35], k = i
    return {
      id: `ENG${i + 1}`, cat: 'rs485',
      pts: [jb, [jb[0] + 0.12, 1.35, jb[2]], [jb[0] + 0.12, 3.22 + k * 0.012, jb[2]], [jb[0] + 0.12, 3.22 + k * 0.012, 0.8 + k * 0.055],
        [-1.6 + k * 0.055, 3.22 + k * 0.012, 0.8 + k * 0.055], [-1.6 + k * 0.055, 3.22 + k * 0.012, 3.55], ...down(k, 3.22 + k * 0.012)],
    }
  })
  const ecr = (id, cat, k, src, up) => ({
    id, cat, pts: [src, [src[0], up, src[2]], [src[0], up, 3.55 + 0.06 * (k - n)], [dxk(k), up, 3.55 + 0.06 * (k - n)], ...down(k, up).slice(1)],
  })
  cables.push(ecr('PRI', 'power', n, SRC.PRI, 2.92))
  cables.push(ecr('BAK', 'power', n + 1, SRC.BAK, 2.92))
  // AMS: under the raised floor from the AMS console to the cabinet, then up the wall into the cable entry
  cables.push({ id: 'AMS', cat: 'eth', pts: [[2.0, 0.1, 3.55], [2.0, -0.22, 3.55], [2.0, -0.22, entry(n + 2)[2]], [entry(n + 2)[0], -0.22, entry(n + 2)[2]], entry(n + 2)] })
  cables.push(ecr('NET', 'eth', n + 3, SRC.NET, 2.92))
  return { cables, engX, engZ, cab: [cabX, 1.6, cabZ] }
}

// engine x positions for n engines (n = 3 gives -5, -1.5, 2)
const ENG_Z = -2.5
const engXs = (n) => { const sp = n <= 3 ? 3.5 : n === 4 ? 3.0 : n === 5 ? 2.6 : 2.4; return Array.from({ length: n }, (_, i) => -1.5 + (i - (n - 1) / 2) * sp) }
// engine room + ECR shell shared by both models
function Room({ ecuSub, n }) {
  const xs = engXs(n)
  return (
    <group>
      {/* floors (ECR floor is raised and see-through so under-floor cables show) */}
      <Box p={[-1, -0.03, -2]} s={[16, 0.06, 9]} c="#2a3440" r={0.9} />
      <Box p={[2, -0.02, 5]} s={[8, 0.06, 5]} c="#5b6672" r={0.9} o={0.5} />
      <Box p={[2, -0.42, 5]} s={[8, 0.04, 5]} c="#232a33" r={0.9} />
      <Label pos={[Math.min(-7.2, xs[0] - 1.6), 0.3, -5.6]} title="ENGINE ROOM" h={0.36} />
      {/* ECR walls */}
      <Box p={[2, 0.5, 2.5]} s={[8, 1.0, 0.12]} c="#c3c8ce" />
      <Box p={[2, 2.0, 2.5]} s={[8, 2.0, 0.04]} c="#9fd3ee" o={0.16} r={0.1} />
      <Box p={[-2.0, 1.5, 5]} s={[0.12, 3.0, 5]} c="#d4d8dc" />
      <Label pos={[0.6, 3.35, 7.3]} title="ENGINE CONTROL ROOM (ECR)" h={0.26} />
      {xs.map((x, i) => <Genset key={i} x={x} z={ENG_Z} n={i + 1} ecuSub={ecuSub} />)}
      {/* trays */}
      <Tray a={[Math.min(-1.6, xs[0] + 0.6), 3.17, 0.85]} b={[Math.max(3.2, xs[n - 1] + 1.2), 3.17, 0.85]} />
      <Tray a={[-1.5, 3.17, 0.85]} b={[-1.5, 3.17, 3.6]} />
      <Tray a={[-1.5, 2.87, 3.4]} b={[2.9, 2.87, 3.4]} />
      <Tray a={[-1.5, 2.87, 3.4]} b={[-1.5, 2.87, 7.1]} />
      <Label pos={[xs[0] + 1.8, 3.55, 0.85]} title="CABLE TRAY" h={0.2} accent="#7d8a96" />
    </group>
  )
}

// primary / backup supply and network server rack on the ECR side wall (same for EDA and EAD)
const SRC = { PRI: [-1.6, 1.2, 5.4], BAK: [-1.55, 0.5, 6.15], NET: [-1.45, 2.0, 6.9] }
function EcrSupplies() {
  return (
    <group>
      <Box p={[-1.68, 0.6, 5.4]} s={[0.5, 1.2, 0.6]} c="#3a3f46" />
      <Label pos={[-1.2, 1.55, 5.4]} title="PRIMARY SUPPLY" sub="24 VDC / 6 A" h={0.2} accent="#e5484d" />
      <Box p={[-1.7, 0.25, 6.15]} s={[0.45, 0.5, 0.55]} c="#2b3442" />
      <Label pos={[-1.1, 0.75, 6.15]} title="BACKUP SUPPLY" sub="24 VDC / 6 A" h={0.2} accent="#e5484d" />
      <Box p={[-1.55, 1.0, 6.95]} s={[0.8, 2.0, 0.6]} c="#1e2834" />
      {[0, 1, 2, 3, 4].map((i) => <Box key={i} p={[-1.14, 0.5 + i * 0.3, 6.95]} s={[0.02, 0.12, 0.5]} c="#33465a" />)}
      <Label pos={[-1.0, 2.35, 6.95]} title="NETWORK SERVER RACK" sub="internet" h={0.2} accent="#2f8ff0" />
    </group>
  )
}

function EdaWorld({ state, doorOpen, n }) {
  const L = useMemo(() => edaLayout(n), [n])
  return (
    <group>
      <Room n={n} />
      {/* ECR equipment */}
      {/* detailed DRUMS-EDA cabinet (same model as the drawings), back on the ECR wall, door facing +x */}
      <group position={[-1.93, L.cab[1], L.cab[2]]} rotation={[0, Math.PI / 2, 0]}>
        <CabinetAssembly m={models.EDA} doorOpen={doorOpen} />
      </group>
      <Label pos={[-1.55, 2.25, 4.0]} title="DRUMS CABINET" sub="ECR wall, bottom ≥ 1.3 m" h={0.24} />
      <group position={[2.0, 0, 3.2]}>
        <Box p={[0, 0.45, 0]} s={[4.0, 0.9, 0.8]} c="#b6bcc3" />
        <Box p={[0, 1.08, -0.15]} s={[4.0, 0.55, 0.1]} c="#8f98a1" rotation={[-0.35, 0, 0]} />
        {[-1.42, -0.47, 0.47, 1.42].map((dx) => (
          <mesh key={dx} position={[dx, 1.11, -0.09]} rotation={[-0.35, 0, 0]}>
            <boxGeometry args={[0.82, 0.42, 0.02]} />
            <meshStandardMaterial color="#0e3c55" emissive="#19a7d6" emissiveIntensity={0.35} />
          </mesh>
        ))}
        <Label pos={[0, 1.85, 0]} title="AMS CONSOLE" sub="alarm & monitoring system" h={0.24} />
      </group>
      <Label pos={[0.3, 0.12, 4.15]} title="AMS" sub="CAT5/6 · Modbus TCP → LR2" h={0.16} accent="#2f8ff0" />
      <EcrSupplies />
      {L.cables.map((c) => <CableTube key={c.id} c={c} state={state} />)}
    </group>
  )
}

// EAD: the AMS console sits in the ECR, its rear doors open towards the viewer, the DRUMS plate inside.
// Console-local coordinates; the group is turned 180° so the open rear faces the camera.
const CON = [2.0, 0, 3.2]
const PLATE_Z = 0.368 // console-local z of the plate back: flush on the console's inner panel (z 0.37)
function eadLayout(n) {
  const plate = [0.55, 0.55, -0.12]
  const PZ = PLATE_Z - 0.12 // plate moved from z 0.12 to sit on the console wall
  const local = [
    // plate-side ends: CPU eth0, ES port 4 and the terminal block (see PlateAssembly placement below)
    { id: 'AMS', cat: 'eth', pts: [[-0.75, 0.5, 0.04], [-0.75, 0.5, 0.0], [-0.75, 0.33, 0.0], [0.538, 0.33, 0.0], [0.538, 0.505, 0.0], [0.538, 0.505, 0.085 + PZ]] },
  ]
  // local → world (rotation 180° about y)
  const W = ([x, y, z]) => [CON[0] - x, y, CON[2] - z]
  const cables = local.map((c) => ({ ...c, pts: c.pts.map(W) }))
  // supplies and internet: from the ECR side wall (as on EDA) up to the tray, down the ECR wall corner,
  // low run into the console and up to the plate (terminal block / switch port 4)
  const feed = (id, cat, k, src, end) => {
    const up = 2.92, zr = 3.62 + k * 0.05, xd = -1.65 + (n + k) * 0.045, yl = 0.25 + k * 0.03, zl = 3.0 - k * 0.006
    return { id, cat, pts: [src, [src[0], up, src[2]], [src[0], up, zr], [xd, up, zr], [xd, yl, zr], [xd, yl, zl], [end[0], yl, zl], [end[0], end[1], zl], end] }
  }
  cables.push(feed('PRI', 'power', 0, SRC.PRI, W([0.47, 0.462, 0.078 + PZ])))
  cables.push(feed('BAK', 'power', 1, SRC.BAK, W([0.455, 0.437, 0.078 + PZ])))
  cables.push(feed('NET', 'eth', 2, SRC.NET, W([0.497, 0.512, 0.07 + PZ])))
  // engine signals: each ECU → cable tray → ECR tray → down into the AMS unit (existing vessel cabling)
  const ams = W([-0.75, 0.8, 0.2])
  engXs(n).forEach((x, k) => {
    const jb = [x + 0.85, 1.35, ENG_Z + 0.35], y = 3.22 + k * 0.012, ax = ams[0] + (k - (n - 1) / 2) * 0.06
    const dx = -1.65 + k * 0.045, yl = 0.1 + k * 0.025, zl = 2.95 - k * 0.02
    cables.push({
      id: `DG${k + 1}`, cat: 'rs485',
      pts: [jb, [jb[0] + 0.12, 1.35, jb[2]], [jb[0] + 0.12, y, jb[2]], [jb[0] + 0.12, y, 0.8 + k * 0.055], [dx, y, 0.8 + k * 0.055],
        [dx, y, 3.4 + k * 0.055], [dx, yl, 3.4 + k * 0.055], [dx, yl, zl], [ax, yl, zl], [ax, 0.32, zl]],
    })
  })
  return { plate, cables }
}
function EadWorld({ state, n }) {
  const L = useMemo(() => eadLayout(n), [n])
  return (
    <group>
      <Room ecuSub="RS-422 → AMS" n={n} />
      <group position={CON} rotation={[0, Math.PI, 0]}>
        {/* AMS console, rear doors open */}
        <Box p={[0, 0.02, 0]} s={[4.2, 0.04, 0.9]} c="#8f98a1" />
        <Box p={[0, 0.45, 0.43]} s={[4.2, 0.9, 0.04]} c="#b6bcc3" />
        <Box p={[-2.08, 0.45, 0]} s={[0.04, 0.9, 0.9]} c="#b6bcc3" />
        <Box p={[2.08, 0.45, 0]} s={[0.04, 0.9, 0.9]} c="#b6bcc3" />
        <Box p={[0, 0.92, 0.05]} s={[4.3, 0.05, 1.0]} c="#c4c9cf" />
        <Box p={[0, 1.2, 0.35]} s={[4.2, 0.5, 0.08]} c="#8f98a1" rotation={[0.35, 0, 0]} />
        {[-1.42, -0.47, 0.47, 1.42].map((dx) => (
          <mesh key={dx} position={[dx, 1.22, 0.3]} rotation={[0.35, 0, 0]}>
            <boxGeometry args={[0.82, 0.4, 0.02]} />
            <meshStandardMaterial color="#0e3c55" emissive="#19a7d6" emissiveIntensity={0.35} />
          </mesh>
        ))}
        <Box p={[-1.75, 0.45, -0.85]} s={[0.03, 0.82, 0.8]} c="#a9b0b7" />
        <Box p={[1.75, 0.45, -0.85]} s={[0.03, 0.82, 0.8]} c="#a9b0b7" />
        <Box p={[0, 0.48, 0.38]} s={[3.9, 0.82, 0.02]} c="#9aa3ab" />
        <Label pos={[0, 1.9, 0.2]} title="AMS CONSOLE" sub="rear doors open" h={0.22} />
        {/* AMS unit and DRUMS plate inside */}
        <Box p={[-0.75, 0.55, 0.2]} s={[0.8, 0.5, 0.3]} c="#566b84" />
        <pointLight position={[0, 0.65, -0.45]} intensity={2.2} distance={3} color="#eaf4ff" />
        <Label pos={[-0.75, 1.3, -0.45]} title="AMS" sub="192.168.100.101 … .107" h={0.13} accent="#2f8ff0" />
        {/* detailed EAD plate (same model as the Install tab), facing the open rear */}
        <group position={[0.55, 0.55, PLATE_Z]} rotation={[0, Math.PI, 0]}>
          <PlateAssembly m={models.EAD} />
        </group>
        <Label pos={[0.55, 0.95, 0.1]} title="DRUMS-EAD" sub="plate 313 × 313 mm" h={0.11} />
      </group>
      <EcrSupplies />
      {L.cables.map((c) => <CableTube key={c.id} c={c} state={state} />)}
    </group>
  )
}

// ---------------------------------------------------------------- camera
const CAMS = {
  EDA: {
    room: { p: [9.5, 8.0, 11.5], t: [-0.8, 0.9, 1.0] },
    engines: { p: [10, 8, -11.5], t: [-1.2, 1.3, -0.8] },
    ecr: { p: [3.8, 3.0, 7.8], t: [-1.4, 1.4, 4.9] },
    cabinet: { p: [0.4, 1.8, 4.4], t: [-1.8, 1.45, 3.95] },
    inside: { p: [-0.75, 1.75, 3.55], t: [-1.85, 1.6, 4.0], fov: 38 },
    poster: { p: [24, 22, 30], t: [0.3, 0.6, 1.6], fov: 22 },
  },
  EAD: {
    room: { p: [9.5, 8.0, 11.5], t: [-0.8, 0.9, 1.0] },
    engines: { p: [10, 8, -11.5], t: [-1.2, 1.3, -0.8] },
    console: { p: [2.0, 1.6, 6.0], t: [2.1, 0.55, 3.3] },
    ecr: { p: [3.8, 3.0, 7.8], t: [-0.6, 1.1, 4.6] },
    plate: { p: [1.5, 0.68, 3.62], t: [1.45, 0.53, 2.83], fov: 40 },
    poster: { p: [24, 22, 30], t: [0.3, 0.6, 1.6], fov: 22 },
  },
}
function Rig({ cam, k }) {
  const { camera, controls } = useThree()
  const goal = useRef(null)
  useEffect(() => { goal.current = { p: new THREE.Vector3(...cam.p), t: new THREE.Vector3(...cam.t), fov: cam.fov || 40, n: 0 } }, [cam, k])
  useFrame(() => {
    const g = goal.current
    if (!g || !controls) return
    camera.position.lerp(g.p, 0.08); controls.target.lerp(g.t, 0.08)
    camera.fov += (g.fov - camera.fov) * 0.1; camera.updateProjectionMatrix(); controls.update()
    if (camera.position.distanceTo(g.p) < 0.01 && controls.target.distanceTo(g.t) < 0.01) goal.current = null
  })
  return null
}

export default function EngineRoom({ m, step, state, poster, resetN, doorOpen, engines = 3 }) {
  const camKey = poster ? 'poster' : doorOpen && m.id === 'EDA' ? 'inside' : step.cam
  const base = CAMS[m.id][camKey] || CAMS[m.id].room
  // wide views pull back a little for more engines
  const f = ['room', 'engines', 'poster'].includes(camKey) || !CAMS[m.id][camKey] ? 1 + Math.max(0, engines - 3) * 0.13 : 1
  const cam = useMemo(() => (f === 1 ? base : { ...base, p: base.p.map((v, i) => base.t[i] + (v - base.t[i]) * f) }), [base, f])
  const World = m.id === 'EDA' ? EdaWorld : EadWorld
  return (
    <Canvas shadows dpr={poster ? 2.5 : [1, 2]} camera={{ position: cam.p, fov: 40, near: 0.05, far: 200 }} gl={{ preserveDrawingBuffer: true, antialias: true }}
      onPointerMissed={() => state.setSel(null)}>
      <color attach="background" args={[poster ? '#eef2f6' : '#08111b']} />
      <hemisphereLight args={['#dfefff', '#1a2430', 0.9]} />
      <directionalLight position={[8, 14, 6]} intensity={1.3} castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-12} shadow-camera-right={12} shadow-camera-top={12} shadow-camera-bottom={-12} />
      <LabelScale.Provider value={poster ? 1.7 : 1}><World state={state} doorOpen={doorOpen} n={engines} /></LabelScale.Provider>
      <OrbitControls makeDefault enableDamping maxPolarAngle={Math.PI * 0.49} />
      <Rig cam={cam} k={`${m.id}/${camKey}/${resetN}/${engines}`} />
    </Canvas>
  )
}
