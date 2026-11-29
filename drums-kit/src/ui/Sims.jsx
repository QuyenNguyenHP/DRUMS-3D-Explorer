import { useMemo, useState } from 'react'

const Toggle = ({ on, label, sub, onClick }) => (
  <button className={`tg ${on ? 'on' : ''}`} onClick={onClick}>
    <i />{label}{sub && <span>{sub}</span>}
  </button>
)

function Lamp({ id, name, state }) {
  return (
    <div className="lamp-ui">
      <div className={`bulb ${state}`} />
      <b>{id}</b><span>{name}</span>
    </div>
  )
}

// ---------------- power ----------------
export function PowerSim({ m, power, setPower, pstate }) {
  const t = (k) => setPower({ ...power, [k]: !power[k] })
  const eda = m.id === 'EDA'
  return (
    <div className="sim">
      <div className="sim-head"><span className="dot" /> SIMULATOR · POWER</div>
      <div className="sim-grid">
        <div>
          <div className="mini">SHIP SUPPLY</div>
          <Toggle on={power.ups} label="Primary 24 V" sub="TB 1/2" onClick={() => t('ups')} />
          {eda && <Toggle on={power.bat} label="Backup 24 V" sub="TB 3/4" onClick={() => t('bat')} />}
        </div>
        <div>
          <div className="mini">IN THE PANEL</div>
          <Toggle on={power.sw1} label="SW1" onClick={() => t('sw1')} />
          {eda && <Toggle on={power.sw2} label="SW2" onClick={() => t('sw2')} />}
          <Toggle on={power.ecb1} label="ECB1" sub={power.ecb1 ? '' : 'tripped'} onClick={() => t('ecb1')} />
          {eda && <Toggle on={power.ecb2} label="ECB2" sub={power.ecb2 ? '' : 'tripped'} onClick={() => t('ecb2')} />}
        </div>
      </div>
      {eda && (
        <div className="lamps">
          <Lamp id="PL1" name="System running" state={pstate.lamps.PL1} />
          <Lamp id="PL2" name="No.1 DC 24 V" state={pstate.lamps.PL2} />
          <Lamp id="PL3" name="No.2 DC 24 V" state={pstate.lamps.PL3} />
        </div>
      )}
      <div className="monitor">
        {pstate.log.map((l, i) => <div key={i}>› {l}</div>)}
      </div>
      <div className="hint">The lamps on the 3D door and the green dots on each device follow this simulator.</div>
    </div>
  )
}

// ---------------- RS-422 ----------------
const JB = [
  { t: 11, pin: 'TX+' }, { t: 12, pin: 'TX−' }, { t: 13, pin: 'RX+' }, { t: 14, pin: 'RX−' }, { t: 15, pin: 'SG' },
]
const DAG_PINS = ['TX−', 'TX+', 'RX+', 'RX−', 'SG']
const CORRECT = { 'TX−': 14, 'TX+': 13, 'RX+': 11, 'RX−': 12, SG: 15 }

function evaluate(map, term) {
  const missing = DAG_PINS.filter((p) => p !== 'SG' && !map[p])
  if (missing.length) return { ok: false, msgs: [`No response: ${missing.join(', ')} not connected.`] }
  const used = Object.values(map).filter(Boolean)
  if (new Set(used).size !== used.length) return { ok: false, msgs: ['Two cores land on the same ECU terminal. Check the wiring.'] }
  const msgs = []
  let ok = true
  // DAG transmit pair must reach the JB receive pair (13/14)
  const tx = [map['TX+'], map['TX−']]
  if (tx.every((x) => x === 11 || x === 12)) { ok = false; msgs.push('Gateway TX is wired to ECU TX: both ends are talking, nobody listens. Cross the pairs over.') }
  else if (map['TX+'] === 14 && map['TX−'] === 13) { ok = false; msgs.push('Gateway TX pair reversed (TX+ on RX−). The ECU cannot read the request.') }
  else if (!(map['TX+'] === 13 && map['TX−'] === 14)) { ok = false; msgs.push('Gateway TX pair is split across two pairs.') }
  const rx = [map['RX+'], map['RX−']]
  if (rx.every((x) => x === 13 || x === 14)) { ok = false; msgs.push('Gateway RX is wired to ECU RX. Cross the pairs over.') }
  else if (map['RX+'] === 12 && map['RX−'] === 11) { ok = false; msgs.push('Gateway RX pair reversed (RX+ on TX−). Replies arrive but cannot be decoded.') }
  else if (!(map['RX+'] === 11 && map['RX−'] === 12)) { ok = false; msgs.push('Gateway RX pair is split across two pairs.') }
  if (ok) {
    msgs.push('Request sent → reply received from the engine controller. Link OK.')
    if (map.SG !== 15) msgs.push('Warning: signal ground (SG) not connected. It may work on the bench but is prone to noise on board.')
    if (!term) msgs.push('Warning: 120 Ω termination is off. Long runs can give intermittent CRC errors.')
  }
  return { ok, warn: ok && (map.SG !== 15 || !term), msgs }
}

export function Rs485Sim({ m }) {
  const [eng, setEng] = useState(0)
  const blank = { 'TX−': 0, 'TX+': 0, 'RX+': 0, 'RX−': 0, SG: 0 }
  const [maps, setMaps] = useState([{ ...blank }, { ...blank }, { ...blank }])
  const [term, setTerm] = useState([true, true, true])
  const [log, setLog] = useState([])
  const map = maps[eng]
  const r = m.rs485[eng]
  const set = (pin, v) => setMaps(maps.map((x, i) => (i === eng ? { ...x, [pin]: Number(v) } : x)))
  const poll = () => {
    const res = evaluate(map, term[eng])
    const time = new Date().toLocaleTimeString()
    setLog([...res.msgs.map((x) => `[${time}] ${r.dag} → ${r.eng}: ${x}`), ...log].slice(0, 12))
  }
  const res = useMemo(() => evaluate(map, term[eng]), [map, term, eng])
  return (
    <div className="sim">
      <div className="sim-head"><span className="dot" /> SIMULATOR · RS-422 LINK</div>
      <div className="seg">
        {m.rs485.map((x, i) => <button key={i} className={eng === i ? 'on' : ''} onClick={() => setEng(i)}>{x.dag} ↔ Eng {x.eng}</button>)}
      </div>
      <div className="mini">Choose where each core of the TTYC-4C lands in the {r.jb.toLowerCase()}.</div>
      <table className="tbl sim-tbl">
        <thead><tr><th>Cabinet TB</th><th>Gateway pin</th><th>→ ECU terminal</th></tr></thead>
        <tbody>
          {DAG_PINS.map((p, i) => (
            <tr key={p}>
              <td className="mono">{r.base + i}</td>
              <td className="mono">{p}</td>
              <td>
                <select value={map[p]} onChange={(e) => set(p, e.target.value)} className={map[p] ? (map[p] === CORRECT[p] ? 'good' : 'bad-soft') : ''}>
                  <option value={0}>— not connected —</option>
                  {JB.map((j) => <option key={j.t} value={j.t}>{j.t} · {j.pin}</option>)}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="row">
        <Toggle on={term[eng]} label="120 Ω termination" sub="DB9 switch (RX)" onClick={() => setTerm(term.map((x, i) => (i === eng ? !x : x)))} />
        <button className="btn" onClick={() => setMaps(maps.map((x, i) => (i === eng ? { ...CORRECT } : x)))}>Show correct wiring</button>
        <button className="btn primary" onClick={poll}>Poll</button>
      </div>
      <div className={`status ${res.ok ? (res.warn ? 'warn' : 'ok') : 'bad'}`}>{res.ok ? (res.warn ? 'LINK OK — with warnings' : 'LINK OK') : 'NO COMMUNICATION'}</div>
      <div className="monitor">{log.length ? log.map((l, i) => <div key={i}>{l}</div>) : <div className="dim-t">Press Poll to send a Modbus request.</div>}</div>
      <div className="hint">Serial settings (baud rate, parity) follow the DECSS configuration and are not simulated.</div>
    </div>
  )
}

// ---------------- network ----------------
const ipOk = (ip) => /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.test(ip) && ip.split('.').every((o) => +o >= 0 && +o <= 255)
const sameNet = (a, b) => a.split('.').slice(0, 3).join('.') === b.split('.').slice(0, 3).join('.')
const host = (ip) => +ip.split('.')[3]

export function NetSim({ m }) {
  const eda = m.id === 'EDA'
  const initTargets = eda
    ? m.ethernet.filter((e) => e.port <= 5 && e.dev !== 'CPU').map((e) => ({ id: e.dev, ip: e.ip, plugged: true, port: `ES ${e.port}` }))
    : m.amsIps.map((ip) => ({ id: `AMS .${host(ip)}`, ip, plugged: true, port: 'AMS' }))
  const [cpuIp, setCpuIp] = useState(eda ? '192.168.100.10' : '192.168.100.')
  const [targets, setTargets] = useState(initTargets)
  const [cpuLink, setCpuLink] = useState(true)
  const [inet, setInet] = useState({ a: true, b: true })
  const [log, setLog] = useState([])

  const check = (t) => {
    if (!ipOk(cpuIp)) return 'CPU address is not a valid IPv4 address'
    if (host(cpuIp) === 0 || host(cpuIp) === 255) return 'CPU host number .0 / .255 is reserved'
    if (!cpuLink) return eda ? 'CPU eth0 cable not connected to the switch' : 'Cable from AMS to CPU eth0 not connected'
    if (eda && !t.plugged) return `${t.id} cable unplugged`
    if (!eda && !targets[0].plugged) return 'AMS cable unplugged'
    if (!ipOk(t.ip)) return `${t.id}: invalid address`
    if (!sameNet(cpuIp, t.ip)) return `different subnet (${cpuIp} vs ${t.ip}, mask /24)`
    const all = [cpuIp, ...targets.map((x) => x.ip)]
    if (all.filter((x) => x === t.ip).length > 1) return `address ${t.ip} used twice: conflict`
    return null
  }
  const ping = () => {
    const time = new Date().toLocaleTimeString()
    const lines = targets.map((t) => { const e = check(t); return `[${time}] ping ${t.ip} (${t.id}) → ${e ? 'FAIL: ' + e : 'reply OK'}` })
    const net = inet.a && inet.b
    lines.push(`[${time}] eth1 DHCP → ${net ? 'address received, internet reachable' : `no lease: ${eda ? 'LR1 cable not connected' : !inet.a ? 'CPU eth1 not patched to switch port 5' : 'vessel internet not on switch port 4'}`}`)
    setLog([...lines, ...log].slice(0, 16))
  }
  return (
    <div className="sim">
      <div className="sim-head"><span className="dot" /> SIMULATOR · NETWORK</div>
      <div className="row">
        <label className="field">CPU eth0 IP<input value={cpuIp} onChange={(e) => setCpuIp(e.target.value.trim())} className="mono" /></label>
        <span className="mini">mask 255.255.255.0</span>
      </div>
      <Toggle on={cpuLink} label={eda ? 'CPU eth0 → ES port 1' : 'AMS → CPU eth0'} onClick={() => setCpuLink(!cpuLink)} />
      <table className="tbl sim-tbl">
        <thead><tr><th>{eda ? 'Device' : 'AMS station'}</th><th>IP</th>{eda && <th>Cable</th>}</tr></thead>
        <tbody>
          {targets.map((t, i) => (
            <tr key={t.id}>
              <td>{t.id} <span className="sub-i">{t.port}</span></td>
              <td><input className="mono ipin" value={t.ip} disabled={!eda} onChange={(e) => setTargets(targets.map((x, j) => (j === i ? { ...x, ip: e.target.value.trim() } : x)))} /></td>
              {eda && <td><input type="checkbox" checked={t.plugged} onChange={() => setTargets(targets.map((x, j) => (j === i ? { ...x, plugged: !x.plugged } : x)))} /></td>}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="row">
        {eda
          ? <Toggle on={inet.a} label="LR1 internet cable" onClick={() => setInet({ a: !inet.a, b: true })} />
          : <>
            <Toggle on={inet.a} label="CPU eth1 → ES 5" onClick={() => setInet({ ...inet, a: !inet.a })} />
            <Toggle on={inet.b} label="Internet → ES 4" onClick={() => setInet({ ...inet, b: !inet.b })} />
          </>}
        <button className="btn primary" onClick={ping}>Ping all</button>
      </div>
      <div className="monitor">{log.length ? log.map((l, i) => <div key={i} className={l.includes('FAIL') || l.includes('no lease') ? 'err' : ''}>{l}</div>) : <div className="dim-t">{eda ? 'Change an address or unplug a cable, then ping.' : 'Enter a free address on the AMS network for eth0, then ping.'}</div>}</div>
    </div>
  )
}
