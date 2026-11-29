import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls, Html, Edges } from '@react-three/drei'
import * as THREE from 'three'
import { compById, powerState, defaultPower } from '../data/model.js'

const S = 0.001 // mm → scene units (metres)
const V = (x, y, z) => new THREE.Vector3(x * S, y * S, z * S)

// ---------------- textures ----------------
function makeLabel(lines, w, h, bg, fg) {
  const k = 6
  const cw = Math.max(32, Math.round(w * k)), ch = Math.max(32, Math.round(h * k))
  const cv = document.createElement('canvas')
  cv.width = cw; cv.height = ch
  const g = cv.getContext('2d')
  g.fillStyle = bg; g.fillRect(0, 0, cw, ch)
  const vertical = w < h * 0.55
  g.save()
  if (vertical) { g.translate(cw / 2, ch / 2); g.rotate(-Math.PI / 2) } else g.translate(cw / 2, ch / 2)
  const span = vertical ? ch : cw, thick = vertical ? cw : ch
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'
  const size1 = Math.min(thick * 0.42, span / Math.max(3, lines[0].length) * 1.5)
  g.font = `700 ${size1}px Inter, Segoe UI, Arial`
  const dy = lines[1] ? size1 * 0.55 : 0
  g.fillText(lines[0], 0, -dy)
  if (lines[1]) {
    const size2 = Math.min(thick * 0.2, span / Math.max(6, lines[1].length) * 1.7)
    g.font = `500 ${size2}px Inter, Segoe UI, Arial`
    g.globalAlpha = 0.75
    g.fillText(lines[1], 0, size1 * 0.6)
  }
  g.restore()
  const t = new THREE.CanvasTexture(cv)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 4
  return t
}

const lum = (hex) => {
  const c = new THREE.Color(hex)
  return 0.3 * c.r + 0.59 * c.g + 0.11 * c.b
}

// ---------------- devices ----------------
function Device({ c, pos, hi, focus, ghost, powered, onHover, onSelect }) {
  const [w, h, d] = c.size
  const mat = useRef()
  const tex = useMemo(() => {
    const fg = lum(c.color) > 0.55 ? '#1b1f24' : '#eef2f6'
    return makeLabel([c.id, c.model.length < 22 ? c.model : ''], w, h, c.color, fg)
  }, [c.id, c.model, c.color, w, h])
  useFrame(({ clock }) => {
    if (!mat.current) return
    const pulse = focus ? 0.35 + 0.25 * Math.sin(clock.elapsedTime * 3) : 0
    mat.current.emissiveIntensity = hi ? 0.9 : pulse
  })
  return (
    <group position={pos}>
      <mesh
        castShadow
        onPointerOver={(e) => { e.stopPropagation(); onHover(c.id) }}
        onPointerOut={() => onHover(null)}
        onClick={(e) => { e.stopPropagation(); onSelect(c.id) }}
      >
        <boxGeometry args={[w * S, h * S, d * S]} />
        <meshStandardMaterial ref={mat} color={c.color} emissive="#19d3ff" emissiveIntensity={0} roughness={0.55} metalness={0.1} transparent opacity={ghost ? 0.25 : 1} />
        {(hi || focus) && <Edges color="#19d3ff" />}
      </mesh>
      <mesh position={[0, 0, (d / 2 + 0.3) * S]}>
        <planeGeometry args={[w * S * 0.98, h * S * 0.98]} />
        <meshBasicMaterial map={tex} transparent opacity={ghost ? 0.25 : 1} toneMapped={false} />
      </mesh>
      {powered !== undefined && (
        <mesh position={[(w / 2 - 3) * S, (h / 2 - 4) * S, (d / 2 + 1) * S]}>
          <sphereGeometry args={[1.6 * S, 10, 10]} />
          <meshBasicMaterial color={powered ? '#40ff7a' : '#3a2a2a'} toneMapped={false} />
        </mesh>
      )}
    </group>
  )
}

// ---------------- terminal block ----------------
export function tbGeom(m) {
  const tb = compById(m, 'TB')
  const [w, h, d] = tb.size
  const pitch = h / tb.count
  const top = tb.pos[1] + h / 2
  return { tb, w, h, d, pitch, top, x: tb.pos[0] }
}
export function tbAnchor(m, n) {
  const g = tbGeom(m)
  return [g.x, g.top - (n - 0.5) * g.pitch, g.d + 2]
}

function TerminalStrip({ m, hiTerminals, focus, onHover, onSelect }) {
  const g = tbGeom(m)
  const tex = useMemo(() => {
    const k = 8
    const cv = document.createElement('canvas')
    cv.width = Math.round(g.w * k); cv.height = Math.round(g.h * k)
    const x = cv.getContext('2d')
    x.fillStyle = '#d8cfb8'; x.fillRect(0, 0, cv.width, cv.height)
    for (let i = 0; i < g.tb.count; i++) {
      const y0 = i * g.pitch * k
      x.fillStyle = i % 2 ? '#d2c8ae' : '#ddd5bf'
      x.fillRect(0, y0, cv.width, g.pitch * k)
      x.fillStyle = '#8f8676'; x.fillRect(0, y0, cv.width, 1.2)
      x.fillStyle = '#2a2620'
      x.font = `700 ${g.pitch * k * 0.72}px Segoe UI, Arial`
      x.textAlign = 'center'; x.textBaseline = 'middle'
      const label = g.tb.labels ? g.tb.labels[i] : String(i + 1)
      x.fillText(label, cv.width / 2, y0 + g.pitch * k / 2)
      // screw heads
      x.fillStyle = '#9aa0a6'
      x.beginPath(); x.arc(cv.width * 0.12, y0 + g.pitch * k / 2, g.pitch * k * 0.28, 0, 7); x.fill()
      x.beginPath(); x.arc(cv.width * 0.88, y0 + g.pitch * k / 2, g.pitch * k * 0.28, 0, 7); x.fill()
    }
    const t = new THREE.CanvasTexture(cv)
    t.colorSpace = THREE.SRGBColorSpace
    t.anisotropy = 8
    return t
  }, [m.id])
  // bridge groups
  const bridges = useMemo(() => {
    const groups = {}
    m.terminals.forEach((t) => { if (t.bridge) (groups[t.bridge] ||= []).push(t.n) })
    return Object.values(groups).map((ns) => [Math.min(...ns), Math.max(...ns)])
  }, [m.id])
  return (
    <group>
      <mesh
        position={[g.x * S, g.tb.pos[1] * S, (g.d / 2) * S]}
        onPointerOver={(e) => { e.stopPropagation(); onHover('TB') }}
        onPointerOut={() => onHover(null)}
        onClick={(e) => { e.stopPropagation(); onSelect('TB') }}
      >
        <boxGeometry args={[g.w * S, g.h * S, g.d * S]} />
        <meshStandardMaterial color="#d8cfb8" roughness={0.7} />
        {focus && <Edges color="#19d3ff" />}
      </mesh>
      <mesh position={[g.x * S, g.tb.pos[1] * S, (g.d + 0.3) * S]}>
        <planeGeometry args={[g.w * S, g.h * S]} />
        <meshBasicMaterial map={tex} toneMapped={false} />
      </mesh>
      {bridges.map(([a, b]) => {
        const ya = tbAnchor(m, a)[1], yb = tbAnchor(m, b)[1]
        return (
          <mesh key={a} position={[(g.x + g.w * 0.3) * S, ((ya + yb) / 2) * S, (g.d + 1.2) * S]}>
            <boxGeometry args={[3 * S, (Math.abs(ya - yb) + g.pitch * 0.6) * S, 1.5 * S]} />
            <meshStandardMaterial color="#e0b20f" metalness={0.4} roughness={0.4} />
          </mesh>
        )
      })}
      {hiTerminals.map((n) => {
        const [x, y, z] = tbAnchor(m, n)
        return (
          <mesh key={n} position={[x * S, y * S, (z + 0.5) * S]}>
            <boxGeometry args={[g.w * 1.08 * S, g.pitch * 0.95 * S, 1 * S]} />
            <meshBasicMaterial color="#19d3ff" transparent opacity={0.55} toneMapped={false} />
          </mesh>
        )
      })}
    </group>
  )
}

// Static, fully assembled mounting plate (used by the On board scene for DRUMS-EAD)
export function PlateAssembly({ m }) {
  const noop = () => {}
  const items = m.components.filter((c) => !c.door && !c.bottom)
  const [pw, ph] = m.enclosure.plate
  return (
    <group>
      <mesh position={[0, 0, -1 * S]} receiveShadow>
        <boxGeometry args={[pw * S, ph * S, 2 * S]} />
        <meshStandardMaterial color="#b8bdc2" metalness={0.55} roughness={0.45} />
      </mesh>
      {[[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([sx, sy], i) => (
        <mesh key={i} position={[sx * (pw / 2 - 22) * S, sy * (ph / 2 - 22) * S, 0.5 * S]}>
          <circleGeometry args={[4 * S, 16]} /><meshBasicMaterial color="#20252b" />
        </mesh>
      ))}
      {m.ducts.map((d, i) => (
        <mesh key={'d' + i} position={[d.x * S, d.y * S, 30 * S]}>
          <boxGeometry args={[d.w * S, d.h * S, 60 * S]} />
          <meshStandardMaterial color="#a3a7ab" roughness={0.8} />
        </mesh>
      ))}
      {m.rails.map((r, i) => (
        <mesh key={'r' + i} position={[r.x * S, r.y * S, 4 * S]}>
          <boxGeometry args={r.dir === 'h' ? [r.len * S, 35 * S, 7.5 * S] : [35 * S, r.len * S, 7.5 * S]} />
          <meshStandardMaterial color="#c9b98a" metalness={0.7} roughness={0.35} />
        </mesh>
      ))}
      {items.map((c) => c.kind === 'tb'
        ? <TerminalStrip key={c.id} m={m} hiTerminals={[]} focus={false} onHover={noop} onSelect={noop} />
        : <Device key={c.id} c={c} pos={V(c.pos[0], c.pos[1], c.size[2] / 2)} hi={false} focus={false} ghost={false}
          powered={['PS', 'CPU', 'ES'].includes(c.id) ? true : undefined} onHover={noop} onSelect={noop} />)}
    </group>
  )
}

// ---------------- door items ----------------
const LAMP = { white: '#fff6dc', green: '#3dff6e', red: '#ff3b3b', off: '#4a4d52' }

function Lamp({ c, state, hi, onHover, onSelect }) {
  const col = state && state !== 'off' ? LAMP[state] : null
  return (
    <group position={[0, 0, 0]}>
      <mesh position={[0, 0, 4 * S]} rotation={[Math.PI / 2, 0, 0]}
        onPointerOver={(e) => { e.stopPropagation(); onHover(c.id) }} onPointerOut={() => onHover(null)}
        onClick={(e) => { e.stopPropagation(); onSelect(c.id) }}>
        <cylinderGeometry args={[15 * S, 15 * S, 8 * S, 28]} />
        <meshStandardMaterial color="#b9bcc0" metalness={0.6} roughness={0.3} emissive="#19d3ff" emissiveIntensity={hi ? 0.6 : 0} />
      </mesh>
      <mesh position={[0, 0, 9 * S]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[11 * S, 11 * S, 3 * S, 28]} />
        <meshStandardMaterial color={col || '#5a5e63'} emissive={col || '#000'} emissiveIntensity={col ? 1.8 : 0} toneMapped={!col} />
      </mesh>
      {col && <pointLight position={[0, 0, 30 * S]} color={col} intensity={0.03} distance={0.25} />}
    </group>
  )
}

function Hmi({ c, on, hi, onHover, onSelect }) {
  const tex = useMemo(() => {
    const cv = document.createElement('canvas'); cv.width = 380; cv.height = 280
    const g = cv.getContext('2d')
    const grd = g.createLinearGradient(0, 0, 0, 280); grd.addColorStop(0, '#0b2a4a'); grd.addColorStop(1, '#071a2e')
    g.fillStyle = grd; g.fillRect(0, 0, 380, 280)
    g.fillStyle = '#19d3ff'; g.font = '700 30px Segoe UI, Arial'; g.fillText('DRUMS', 18, 42)
    g.font = '15px Segoe UI, Arial'; g.fillStyle = '#9fc4e0'
    ;['DG1  ●  running', 'DG2  ●  running', 'DG3  ●  running'].forEach((s, i) => g.fillText(s, 20, 90 + i * 34))
    g.fillStyle = '#5f86a6'; g.fillText('192.168.100.14', 20, 250)
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t
  }, [])
  return (
    <group>
      <mesh position={[0, 0, 4 * S]}
        onPointerOver={(e) => { e.stopPropagation(); onHover(c.id) }} onPointerOut={() => onHover(null)}
        onClick={(e) => { e.stopPropagation(); onSelect(c.id) }}>
        <boxGeometry args={[205 * S, 152 * S, 8 * S]} />
        <meshStandardMaterial color="#16181c" emissive="#19d3ff" emissiveIntensity={hi ? 0.4 : 0} />
        {hi && <Edges color="#19d3ff" />}
      </mesh>
      <mesh position={[0, 2 * S, 8.3 * S]}>
        <planeGeometry args={[175 * S, 125 * S]} />
        {on ? <meshBasicMaterial map={tex} toneMapped={false} /> : <meshStandardMaterial color="#050608" roughness={0.15} metalness={0.5} />}
      </mesh>
    </group>
  )
}

function Nameplate({ text, w, h, pos }) {
  const tex = useMemo(() => makeLabel([text], w, h, '#1b1d20', '#e8eef3'), [text, w, h])
  return (
    <mesh position={pos}>
      <planeGeometry args={[w * S, h * S]} />
      <meshBasicMaterial map={tex} toneMapped={false} />
    </mesh>
  )
}

// ---------------- cabinet ----------------
function Cabinet({ m, doorOpen, children, doorItems }) {
  const { w, h, d, color } = m.enclosure
  const door = useRef()
  const target = doorOpen ? -1.9 : 0
  useFrame((_, dt) => {
    if (door.current) door.current.rotation.y += (target - door.current.rotation.y) * Math.min(1, dt * 4)
  })
  const wall = <meshStandardMaterial color={color} roughness={0.75} side={THREE.DoubleSide} />
  const t = 3
  return (
    <group>
      <mesh position={[0, 0, -10 * S]} receiveShadow><boxGeometry args={[w * S, h * S, t * S]} />{wall}</mesh>
      <mesh position={[(-w / 2) * S, 0, ((d - 10) / 2) * S]}><boxGeometry args={[t * S, h * S, (d + 10) * S]} />{wall}</mesh>
      <mesh position={[(w / 2) * S, 0, ((d - 10) / 2) * S]}><boxGeometry args={[t * S, h * S, (d + 10) * S]} />{wall}</mesh>
      <mesh position={[0, (h / 2) * S, ((d - 10) / 2) * S]}><boxGeometry args={[w * S, t * S, (d + 10) * S]} />{wall}</mesh>
      <mesh position={[0, (-h / 2) * S, ((d - 10) / 2) * S]}><boxGeometry args={[w * S, t * S, (d + 10) * S]} />{wall}</mesh>
      {/* wall lugs */}
      {[[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([sx, sy], i) => (
        <mesh key={i} position={[sx * 175 * S, sy * (h / 2 + 22) * S, -8 * S]}>
          <boxGeometry args={[32 * S, 44 * S, 4 * S]} />
          <meshStandardMaterial color="#8d9297" metalness={0.5} roughness={0.4} />
        </mesh>
      ))}
      {children}
      {/* door, hinged on the left edge */}
      <group ref={door} position={[(-w / 2) * S, 0, d * S]}>
        <mesh position={[(w / 2) * S, 0, 0]}>
          <boxGeometry args={[w * S, h * S, 4 * S]} />
          <meshStandardMaterial color={color} roughness={0.8} />
        </mesh>
        <group position={[(w / 2) * S, 0, 2 * S]}>{doorItems}</group>
      </group>
    </group>
  )
}

// Static, fully assembled EDA cabinet with an opening door (used by the On board scene)
export function CabinetAssembly({ m, doorOpen }) {
  const st = powerState(m.id, defaultPower)
  const [hover, setHover] = useState(null)
  const noop = () => {}
  const h = { onHover: setHover, onSelect: noop }
  const plateItems = m.components.filter((c) => !c.door && !c.bottom && !c.frame)
  const doorItems = m.components.filter((c) => c.door)
  const bottomItems = m.components.filter((c) => c.bottom)
  const [pw, ph] = m.enclosure.plate
  const hc = hover && compById(m, hover)
  return (
    <group>
      <Cabinet m={m} doorOpen={doorOpen} doorItems={doorItems.map((c) => (
        <group key={c.id} position={V(c.pos[0], c.pos[1], 0)}>
          {c.kind === 'lamp' && <Lamp c={c} state={st.lamps[c.id]} hi={hover === c.id} {...h} />}
          {c.kind === 'hmi' && <Hmi c={c} on hi={hover === c.id} {...h} />}
        </group>
      ))}>
        <mesh position={[0, 0, -1 * S]} receiveShadow>
          <boxGeometry args={[pw * S, ph * S, 2 * S]} />
          <meshStandardMaterial color="#b8bdc2" metalness={0.55} roughness={0.45} />
        </mesh>
        {m.ducts.map((d, i) => (
          <mesh key={'d' + i} position={[d.x * S, d.y * S, 30 * S]}>
            <boxGeometry args={[d.w * S, d.h * S, 60 * S]} />
            <meshStandardMaterial color="#a3a7ab" roughness={0.8} />
          </mesh>
        ))}
        {m.rails.map((r, i) => (
          <mesh key={'r' + i} position={[r.x * S, r.y * S, 4 * S]}>
            <boxGeometry args={r.dir === 'h' ? [r.len * S, 35 * S, 7.5 * S] : [35 * S, r.len * S, 7.5 * S]} />
            <meshStandardMaterial color="#c9b98a" metalness={0.7} roughness={0.35} />
          </mesh>
        ))}
        {plateItems.map((c) => c.kind === 'tb'
          ? <TerminalStrip key={c.id} m={m} hiTerminals={[]} focus={hover === 'TB'} {...h} />
          : <Device key={c.id} c={c} pos={V(c.pos[0], c.pos[1], c.size[2] / 2)} hi={hover === c.id} focus={false} ghost={false} powered={st.powered[c.id]} {...h} />)}
        {bottomItems.map((c) => (
          <mesh key={c.id} position={V(c.pos[0], -m.enclosure.h / 2 - c.size[2] / 2 + 2, c.pos[1])}>
            {c.kind === 'rj45'
              ? <cylinderGeometry args={[12 * S, 12 * S, c.size[2] * S, 24]} />
              : <boxGeometry args={[c.size[0] * S, c.size[2] * S, c.size[1] * S]} />}
            <meshStandardMaterial color={c.color} />
          </mesh>
        ))}
      </Cabinet>
      {hc && (
        <Html position={hc.door ? V(hc.pos[0], hc.pos[1] + 40, m.enclosure.d + 20) : V(hc.pos[0], hc.pos[1] + hc.size[1] / 2 + 14, hc.size[2])} center zIndexRange={[20, 10]}>
          <div className="hover-card"><b>{hc.id}</b> {hc.name}<span>{hc.model}</span></div>
        </Html>
      )}
    </group>
  )
}

// ---------------- wires & cables ----------------
function Tube({ pts, color, radius = 1.4, opacity = 1 }) {
  const geo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3(pts.map((p) => V(...p)), false, 'catmullrom', 0.3)
    return new THREE.TubeGeometry(curve, 64, radius * S, 8, false)
  }, [JSON.stringify(pts), radius])
  return (
    <mesh geometry={geo}>
      <meshStandardMaterial color={color} roughness={0.5} transparent={opacity < 1} opacity={opacity} emissive={color} emissiveIntensity={0.35} />
    </mesh>
  )
}

const RS_COL = { Green: '#2f9e44', Yellow: '#f2c200', White: '#f1f3f5', Brown: '#8b5a2b' }
export function wireColour(wr) {
  if (wr.colour && RS_COL[wr.colour]) return RS_COL[wr.colour]
  if (wr.cat === 'rs485') return '#adb5bd'
  if (wr.w.startsWith('LS')) return '#868e96'
  if (wr.w.startsWith('R')) return '#f08c00'
  if (wr.w.startsWith('N')) return '#1c7ed6'
  return '#e03131'
}

function anchor(m, id) {
  if (id.startsWith('TB#')) return tbAnchor(m, Number(id.slice(3)))
  const c = compById(m, id)
  if (!c) return [0, 0, 0]
  if (c.door) return [-m.enclosure.w / 2 + 15, c.pos[1], 200] // runs to the hinge bundle
  if (c.frame) return [c.pos[0], c.pos[1], 200]
  return [c.pos[0], c.pos[1], c.size[2] + 2]
}

function WireRoute({ m, wr, idx }) {
  const a = anchor(m, wr.a), b = anchor(m, wr.b)
  const lift = 45 + (idx % 6) * 6
  const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.max(a[2], b[2]) + lift]
  const pts = [a, [a[0], a[1], a[2] + lift * 0.6], mid, [b[0], b[1], b[2] + lift * 0.6], b]
  return <Tube pts={pts} color={wireColour(wr)} radius={1.5} />
}

// ---------------- external (ship side) ----------------
function ExtBox({ label, sub, pos, size = [110, 70, 60], color = '#2a3a4c', hi }) {
  const tex = useMemo(() => makeLabel([label, sub || ''], size[0], size[1], color, '#e9f2fa'), [label, sub, color])
  return (
    <group position={V(...pos)}>
      <mesh><boxGeometry args={size.map((v) => v * S)} /><meshStandardMaterial color={color} roughness={0.6} />{hi && <Edges color="#19d3ff" />}</mesh>
      <mesh position={[0, 0, (size[2] / 2 + 0.5) * S]}><planeGeometry args={[size[0] * S, size[1] * S]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh>
    </group>
  )
}

function externalLayout(m) {
  if (m.id === 'EDA') {
    const gy = -m.enclosure.h / 2
    const box = (id, label, sub, x, y, cat, color) => ({ id, label, sub, pos: [x, y, 60], cat, color })
    const boxes = [
      box('UPS', 'PRIMARY SUPPLY', '24 VDC 6 A', -330, -560, 'power', '#5c2b2b'),
      box('BAT', 'BACKUP SUPPLY', '24 VDC 6 A', -200, -560, 'power', '#5c2b2b'),
      box('JB1', 'DG#1 ECU 1', 'RS-422 Modbus RTU', -60, -600, 'rs485', '#2b4a3a'),
      box('JB2', 'DG#2 ECU 2', 'RS-422 Modbus RTU', 80, -600, 'rs485', '#2b4a3a'),
      box('JB3', 'DG#3 ECU 3', 'RS-422 Modbus RTU', 220, -600, 'rs485', '#2b4a3a'),
      box('NET', 'NETWORK RACK', 'internet', 420, -420, 'lan', '#2b3550'),
      box('AMS', 'AMS', 'Modbus TCP', 420, -250, 'lan', '#2b3550'),
    ]
    const tb = (n) => tbAnchor(m, n)
    const viaGland = (from, gx, to, bend = 60) => [
      [from[0], from[1] + 35, from[2]], [from[0], from[1] + 120, from[2] + 40],
      [gx, gy - 60, 125], [gx, gy + 5, 125], [gx, gy + 60, bend], [to[0] - 30, to[1] - 20, to[2] + 25], to,
    ]
    const cables = [
      { id: 'c-ups', cat: 'power', color: '#7a1f1f', pts: viaGland(boxes[0].pos, -120, tb(1.5)), label: 'TPYC-4' },
      { id: 'c-bat', cat: 'power', color: '#7a1f1f', pts: viaGland(boxes[1].pos, -95, tb(3.5)), label: 'TPYC-4' },
      { id: 'c-jb1', cat: 'rs485', color: '#2b2b2b', pts: viaGland(boxes[2].pos, -60, tb(35)), label: 'TTYC-4C' },
      { id: 'c-jb2', cat: 'rs485', color: '#2b2b2b', pts: viaGland(boxes[3].pos, -30, tb(40)), label: 'TTYC-4C' },
      { id: 'c-jb3', cat: 'rs485', color: '#2b2b2b', pts: viaGland(boxes[4].pos, 0, tb(45)), label: 'TTYC-4C' },
      { id: 'c-net', cat: 'lan', color: '#1f6fd1', pts: [[boxes[5].pos[0] - 55, boxes[5].pos[1], 60], [250, -420, 150], [140, -360, 150], [127, gy - 14, 150]] },
      { id: 'c-ams', cat: 'lan', color: '#1f6fd1', pts: [[boxes[6].pos[0] - 55, boxes[6].pos[1], 60], [260, -300, 85], [150, -350, 85], [127, gy - 14, 85]] },
    ]
    return { boxes, cables }
  }
  // EAD: plate in a console
  const tbp = (n) => tbAnchor(m, n)
  const cpu = compById(m, 'CPU'), es = compById(m, 'ES')
  const boxes = [
    { id: 'UPS', label: 'UPS', sub: '24 VDC 5 A', pos: [-130, -260, 40], cat: 'power', color: '#5c2b2b' },
    { id: 'AMS', label: 'AMS', sub: '.101 .103 .105 .106 .107', pos: [-320, 90, 40], cat: 'lan', color: '#2b3550' },
    { id: 'NET', label: 'VESSEL INTERNET', sub: 'DHCP', pos: [320, 90, 40], cat: 'lan', color: '#2b3550' },
  ]
  const cables = [
    { id: 'c-ups', cat: 'power', color: '#7a1f1f', pts: [[-130, -225, 40], [-60, -180, 60], [20, -150, 70], [tbp(1.5)[0] - 20, tbp(1.5)[1], 55], tbp(1.5)] },
    { id: 'c-ams', cat: 'lan', color: '#1f6fd1', pts: [[-265, 90, 40], [-190, 140, 90], [-30, 120, 100], [cpu.pos[0], cpu.pos[1] + 40, 80], [cpu.pos[0], cpu.pos[1] + 30, cpu.size[2] + 2]] },
    { id: 'c-net', cat: 'lan', color: '#1f6fd1', pts: [[265, 90, 40], [200, 130, 90], [120, 120, 100], [es.pos[0], es.pos[1] + 40, 90], [es.pos[0], es.pos[1] + 20, es.size[2] + 2]] },
  ]
  return { boxes, cables }
}

function Clearance({ m }) {
  const { w, h, d } = m.enclosure
  return (
    <group>
      {/* wall and floor */}
      <mesh position={[0, -500 * S, -14 * S]}><planeGeometry args={[1600 * S, 2600 * S]} /><meshStandardMaterial color="#3b4654" /></mesh>
      <mesh position={[0, (-h / 2 - 1300) * S, 500 * S]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[1600 * S, 1050 * S]} /><meshStandardMaterial color="#2c3440" /></mesh>
      <mesh position={[0, 0, (d + 300) * S]}><boxGeometry args={[w * S, h * S, 600 * S]} /><meshBasicMaterial color="#19d3ff" transparent opacity={0.12} depthWrite={false} /><Edges color="#19d3ff" /></mesh>
      <mesh position={[0, (-h / 2 - 650) * S, (d / 2) * S]}><boxGeometry args={[w * S, 1300 * S, d * S]} /><meshBasicMaterial color="#ffb02e" transparent opacity={0.12} depthWrite={false} /><Edges color="#ffb02e" /></mesh>
      <Html position={V(w / 2 + 20, 0, d + 300)} center><div className="dim">≥ 600 mm in front</div></Html>
      <Html position={V(w / 2 + 20, -h / 2 - 650, d / 2)} center><div className="dim amber">≥ 1300 mm to floor</div></Html>
    </group>
  )
}

function Console({ m }) {
  return (
    <group>
      <mesh position={[0, -30 * S, -14 * S]}><boxGeometry args={[900 * S, 560 * S, 6 * S]} /><meshStandardMaterial color="#59626d" /></mesh>
      <mesh position={[0, -310 * S, 110 * S]}><boxGeometry args={[900 * S, 6 * S, 250 * S]} /><meshStandardMaterial color="#4a525c" /></mesh>
      <Html position={V(-400, 230, 0)}><div className="dim">ECR console (illustrative)</div></Html>
    </group>
  )
}

// ---------------- camera ----------------
function presets(m, step) {
  if (m.id === 'EAD') {
    const wide = step?.external
    return {
      front: wide ? { p: [0, -0.04, 1.35], t: [0, -0.04, 0.03] } : { p: [0, 0, 0.72], t: [0, 0, 0.03] },
      tb: { p: [0.16, -0.08, 0.36], t: [0.063, -0.108, 0.02] },
      door: { p: [0, 0, 0.72], t: [0, 0, 0.03] }, bottom: { p: [0, 0, 0.72], t: [0, 0, 0.03] }, side: { p: [0.6, 0.2, 0.8], t: [0, 0, 0] },
    }
  }
  const ext = step?.external
  return {
    front: ext ? { p: [0.35, -0.3, 1.9], t: [0.02, -0.25, 0.08] } : { p: [0, 0, 1.3], t: [0, 0, 0.05] },
    door: { p: [0.28, 0.05, 1.35], t: [0, 0, 0.25] },
    tb: { p: [0.3, -0.12, 0.55], t: [0.12, -0.135, 0.03] },
    bottom: { p: [0.75, -1.15, 1.25], t: [0.02, -0.4, 0.1] },
    side: { p: [2.4, -0.15, 2.6], t: [0, -0.7, 0.3] },
  }
}

function Rig({ view, viewKey }) {
  const { camera, controls } = useThree()
  const anim = useRef(null)
  useEffect(() => { anim.current = { p: new THREE.Vector3(...view.p), t: new THREE.Vector3(...view.t), k: 0 } }, [viewKey])
  useFrame((_, dt) => {
    const a = anim.current
    if (!a || !controls) return
    a.k += dt
    const f = 1 - Math.exp(-dt * 4.5)
    camera.position.lerp(a.p, f)
    controls.target.lerp(a.t, f)
    controls.update()
    if (a.k > 1.8) anim.current = null
  })
  return null
}

// ---------------- scene ----------------
function World(props) {
  const { m, step, visible, ghostAll, focus, hover, setHover, selected, onSelect, power, wires, hiTerminals, doorOpen, labels, flyTo, resetN } = props
  const isOn = (c) => visible.includes(c.step)
  const st = power
  const hi = (id) => hover === id || selected === id
  const handlers = { onHover: setHover, onSelect }

  const plateItems = m.components.filter((c) => !c.door && !c.bottom && isOn(c))
  const doorItems = m.components.filter((c) => c.door && isOn(c))
  const bottomItems = m.components.filter((c) => c.bottom && isOn(c))
  const [pw, ph] = m.enclosure.plate
  const showRails = visible.includes('rails')
  const ext = step?.external ? externalLayout(m) : null

  const pv = presets(m, step)
  let view = pv[step?.view || 'front'] || pv.front
  let viewKey = `${m.id}-${step?.id}-${step?.view}-${!!step?.external}-${resetN}`
  if (flyTo) {
    const c = compById(m, flyTo.id)
    if (c && !c.door && !c.bottom) {
      const t = [c.pos[0] * S, c.pos[1] * S, (c.size[2] / 2) * S]
      view = { p: [t[0] + 0.06, t[1] + 0.03, t[2] + 0.42], t }
      viewKey = `fly-${flyTo.id}-${flyTo.n}`
    } else if (c) {
      view = c.door ? pv.door : pv.bottom
      viewKey = `fly-${flyTo.id}-${flyTo.n}`
    }
  }

  const plate = (
    <group>
      <mesh position={[0, 0, -1 * S]} receiveShadow>
        <boxGeometry args={[pw * S, ph * S, 2 * S]} />
        <meshStandardMaterial color="#b8bdc2" metalness={0.55} roughness={0.45} />
      </mesh>
      {m.enclosure.kind === 'plate' && [[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([sx, sy], i) => (
        <mesh key={i} position={[sx * (pw / 2 - 22) * S, sy * (ph / 2 - 22) * S, 0.5 * S]}>
          <circleGeometry args={[4 * S, 16]} /><meshBasicMaterial color="#20252b" />
        </mesh>
      ))}
      {showRails && m.ducts.map((d, i) => (
        <mesh key={'d' + i} position={[d.x * S, d.y * S, 30 * S]}>
          <boxGeometry args={[d.w * S, d.h * S, 60 * S]} />
          <meshStandardMaterial color="#a3a7ab" roughness={0.8} transparent opacity={0.92} />
        </mesh>
      ))}
      {showRails && m.rails.map((r, i) => (
        <mesh key={'r' + i} position={[r.x * S, r.y * S, 4 * S]}>
          <boxGeometry args={r.dir === 'h' ? [r.len * S, 35 * S, 7.5 * S] : [35 * S, r.len * S, 7.5 * S]} />
          <meshStandardMaterial color="#c9b98a" metalness={0.7} roughness={0.35} />
        </mesh>
      ))}
      {plateItems.map((c) => c.kind === 'tb'
        ? <TerminalStrip key={c.id} m={m} hiTerminals={hiTerminals} focus={focus.includes('TB') || hi('TB')} {...handlers} />
        : c.frame
          ? <Device key={c.id} c={c} pos={V(c.pos[0], c.pos[1], 230)} hi={hi(c.id)} focus={focus.includes(c.id)} ghost={false} {...handlers} />
          : <Device key={c.id} c={c} pos={V(c.pos[0], c.pos[1], c.size[2] / 2)} hi={hi(c.id)} focus={focus.includes(c.id)} ghost={ghostAll && !hi(c.id)} powered={st.powered[c.id]} {...handlers} />)}
      {wires.map((wr, i) => <WireRoute key={wr.w + i} m={m} wr={wr} idx={i} />)}
      {labels && [...plateItems, ...bottomItems].filter((c) => c.kind !== 'tb').map((c) => (
        <Html key={'l' + c.id} position={c.bottom ? V(c.pos[0], -m.enclosure.h / 2 - 20, c.pos[1]) : V(c.pos[0], c.pos[1] + c.size[1] / 2 + 6, c.size[2])} center zIndexRange={[5, 0]}>
          <div className="tag">{c.id}</div>
        </Html>
      ))}
    </group>
  )

  const hovered = hover && compById(m, hover)
  return (
    <>
      <Rig view={view} viewKey={viewKey} />
      {m.enclosure.kind === 'cabinet' ? (
        <Cabinet m={m} doorOpen={doorOpen} doorItems={doorItems.map((c) => (
          <group key={c.id} position={V(c.pos[0], c.pos[1], 0)}>
            {c.kind === 'lamp' && <Lamp c={c} state={st.lamps[c.id]} hi={hi(c.id) || focus.includes(c.id)} {...handlers} />}
            {c.kind === 'hmi' && <Hmi c={c} on={!!st.powered.HMI} hi={hi(c.id) || focus.includes(c.id)} {...handlers} />}
            {labels && <Html position={V(0, c.kind === 'hmi' ? 92 : 24, 10)} center zIndexRange={[5, 0]}><div className="tag">{c.id}</div></Html>}
          </group>
        ))}>
          {plate}
          {bottomItems.map((c) => (
            <mesh key={c.id} position={V(c.pos[0], -m.enclosure.h / 2 - c.size[2] / 2 + 2, c.pos[1])}
              onPointerOver={(e) => { e.stopPropagation(); setHover(c.id) }} onPointerOut={() => setHover(null)}
              onClick={(e) => { e.stopPropagation(); onSelect(c.id) }}>
              {c.kind === 'rj45'
                ? <cylinderGeometry args={[12 * S, 12 * S, c.size[2] * S, 24]} />
                : <boxGeometry args={[c.size[0] * S, c.size[2] * S, c.size[1] * S]} />}
              <meshStandardMaterial color={c.color} emissive="#19d3ff" emissiveIntensity={hi(c.id) || focus.includes(c.id) ? 0.7 : 0} />
            </mesh>
          ))}
        </Cabinet>
      ) : plate}

      {step?.id === 'site' && m.id === 'EDA' && <Clearance m={m} />}
      {ext && m.id === 'EAD' && <Console m={m} />}
      {ext && ext.boxes.map((b) => <ExtBox key={b.id} {...b} hi={step.cables && (step.cables === 'all' || step.cables === b.cat)} />)}
      {ext && ext.cables.map((c) => {
        const on = step.cables && (step.cables === 'all' || step.cables === c.cat)
        return <Tube key={c.id} pts={c.pts} color={c.color} radius={on ? 4 : 2.5} opacity={step.cables && !on ? 0.25 : 1} />
      })}

      {hovered && (
        <Html position={hovered.door ? V(hovered.pos[0], hovered.pos[1] + 40, m.enclosure.d + 20) : hovered.bottom ? V(hovered.pos[0], -m.enclosure.h / 2 - 40, hovered.pos[1]) : V(hovered.pos[0], hovered.pos[1] + hovered.size[1] / 2 + 14, hovered.size[2])} center zIndexRange={[20, 10]}>
          <div className="hover-card"><b>{hovered.id}</b> {hovered.name}<span>{hovered.model}</span></div>
        </Html>
      )}
    </>
  )
}

export default function Scene(props) {
  return (
    <Canvas shadows dpr={[1, 2]} camera={{ position: [0, 0, 1.3], fov: 38, near: 0.01, far: 30 }} onPointerMissed={() => props.onSelect(null)}>
      <color attach="background" args={['#0d1622']} />
      <hemisphereLight args={['#dbe8ff', '#1a222c', 0.75]} />
      <directionalLight position={[1.2, 2, 2.5]} intensity={1.15} castShadow />
      <directionalLight position={[-1.5, 0.5, 1.5]} intensity={0.5} />
      <World {...props} />
      <OrbitControls makeDefault enableDamping dampingFactor={0.12} minDistance={0.15} maxDistance={6} />
      <gridHelper args={[6, 60, '#1d3047', '#14202f']} position={[0, -1.6, 0]} />
    </Canvas>
  )
}
