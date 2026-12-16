import { useEffect, useState } from 'react'
import { shipScope } from '../data/steps.js'
import { storyPhotos, layerRows, sameRows, compareRows, prosCons, needs } from '../data/story.js'
import { models } from '../data/model.js'
import { cablesFor, engText, engineNote } from '../data/engines.js'
import { PowerSim, Rs485Sim, NetSim } from './Sims.jsx'

function useStored(key, init) {
  const [v, setV] = useState(() => {
    try { return JSON.parse(localStorage.getItem(key)) ?? init } catch { return init }
  })
  useEffect(() => { setV(() => { try { return JSON.parse(localStorage.getItem(key)) ?? init } catch { return init } }) }, [key])
  const set = (nv) => { setV(nv); try { localStorage.setItem(key, JSON.stringify(nv)) } catch { /* private mode */ } }
  return [v, set]
}

export default function StepPanel(props) {
  const { m, mode, step, idx, total, onPrev, onNext } = props
  const n = props.engines || 3
  const eNote = mode !== 'install' && (step.table === 'facts' || step.table === 'cables' || step.table === 'shipScope') ? engineNote((mode === 'overview' && step.model) || m.id, n) : null
  const [photo, setPhoto] = useState(null)
  const unit = mode === 'install' ? 'STEP' : 'VIEW'
  const kicker = { install: 'INSTALL', onboard: 'ARRANGEMENT', overview: 'OVERVIEW' }[mode] || 'OVERVIEW'
  return (
    <aside className="panel">
      <div className="panel-scroll">
        <div className="step-head">
          <div className="step-no">{String(idx + 1).padStart(2, '0')}</div>
          <div>
            <div className="kicker">{kicker} · {unit} {idx + 1} OF {total}</div>
            <h1>{step.title}</h1>
          </div>
        </div>
        {step.body.map((p, i) => <p key={i} className="lead">{p}</p>)}
        {step.flow && <Flow m={m} />}
        {props.extra}
        {step.table && <Table name={step.table} {...props} />}
        {step.table2 && <Table name={step.table2} {...props} />}
        {step.note && <div className="note"><b>NOTE</b>{step.note}</div>}
        {step.after?.map((p, i) => <p key={i} className="lead">{p}</p>)}
        {eNote && <div className="flag">⚑ {eNote}</div>}
        {step.flag && <div className="flag">⚑ <b>To confirm:</b> {step.flag}</div>}
        {step.sim === 'power' && <PowerSim m={m} power={props.power} setPower={props.setPower} pstate={props.pstate} />}
        {step.sim === 'rs485' && <Rs485Sim m={m} />}
        {step.sim === 'network' && <NetSim m={m} />}
        {step.checklist && <Checklist k={`drums-kit:${m.id}:${mode}:${step.id}`} items={step.checklist} />}
        {step.photos && (
          <div className="photos">
            <div className="sec">PHOTOS</div>
            <div className="thumbs">
              {step.photos.map((k) => { const src = m.photos[k] || storyPhotos[k]; return src && (
                <img key={k} src={src} alt={k} onClick={() => setPhoto(src)} loading="lazy" />
              ) })}
            </div>
          </div>
        )}
      </div>
      <div className="panel-nav">
        <button onClick={onPrev} disabled={idx === 0}>← Back</button>
        <span className="keys">← → {unit.toLowerCase()}s</span>
        <button className="primary" onClick={onNext} disabled={idx === total - 1}>Next →</button>
      </div>
      {photo && <div className="lightbox" onClick={() => setPhoto(null)}><img src={photo} alt="" /></div>}
    </aside>
  )
}

function Flow({ m }) {
  const src = m.id === 'EDA' ? ['Engines No.1–3', 'DECSS · Modbus RTU'] : ['AMS', 'Modbus TCP']
  const nodes = [src, ['DRUMS panel', 'collect · store · encrypt'], ['Internet', 'vessel network'], ['Shore server', 'database'], ['Dashboard', 'you']]
  return (
    <div className="flow">
      {nodes.map(([a, b], i) => (
        <div key={i} className="flow-node"><b>{a}</b><span>{b}</span>{i < nodes.length - 1 && <i>→</i>}</div>
      ))}
    </div>
  )
}

function Checklist({ k, items }) {
  const [done, setDone] = useStored(k, [])
  const toggle = (i) => setDone(done.includes(i) ? done.filter((x) => x !== i) : [...done, i])
  return (
    <div className="checklist">
      <div className="sec">CHECKLIST · {done.length}/{items.length}</div>
      {items.map((t, i) => (
        <label key={i} className={done.includes(i) ? 'done' : ''}>
          <input type="checkbox" checked={done.includes(i)} onChange={() => toggle(i)} />{t}
        </label>
      ))}
      {done.length > 0 && <button className="link" onClick={() => setDone([])}>Clear ticks</button>}
    </div>
  )
}

function Table(props) {
  const { name, m, step, mode, stepWires, allWires, setWireHover, onPick } = props
  const n = mode === 'install' ? 3 : props.engines || 3
  const T = (s) => engText(s, n)
  const [ticks, setTicks] = useStored(`drums-kit:${m.id}:bom`, [])
  const hoverOff = () => setWireHover(null)
  const comps = (ids) => ids.map((id) => m.components.find((c) => c.id === id)).filter(Boolean)
  const partRows = (list, check) => (
    <table className="tbl click">
      <thead><tr>{check && <th></th>}<th>Tag</th><th>Description</th><th>Model</th></tr></thead>
      <tbody>
        {list.map((c) => (
          <tr key={c.id} onClick={() => onPick(c.id)} onMouseEnter={() => setWireHover({ comps: [c.id] })} onMouseLeave={hoverOff}>
            {check && <td onClick={(e) => e.stopPropagation()}><input type="checkbox" checked={ticks.includes(c.id)} onChange={() => setTicks(ticks.includes(c.id) ? ticks.filter((x) => x !== c.id) : [...ticks, c.id])} /></td>}
            <td><span className="pill">{c.id}</span></td>
            <td>{c.name}<div className="sub">{c.spec}</div></td>
            <td className="mono">{c.model}{c.flag && <span className="f" title={c.flag}> ⚑</span>}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
  switch (name) {
    case 'bom':
      return <><div className="sec">BILL OF MATERIALS · {ticks.length}/{m.components.length} checked</div>{partRows(m.components, true)}
        <div className="hint">From the drawing’s equipment list and the panel photos. Wire, ferrules, markers, ducts, DIN rail and glands are not listed yet.</div></>
    case 'doorItems':
      return <><div className="sec">DOOR, BOTTOM COVER AND FRAME</div>{partRows(m.components.filter((c) => c.door || c.bottom || c.frame))}</>
    case 'stepParts':
      return <><div className="sec">PARTS IN THIS STEP</div>{partRows(comps(step.focus || []))}</>
    case 'facts': {
      const mm = (mode === 'overview' && step.model && models[step.model]) || m
      return <><div className="sec">{mm.title} AT A GLANCE</div><table className="tbl"><tbody>{mm.facts.map(([a, b]) => <tr key={a}><th>{a}</th><td>{T(b)}</td></tr>)}</tbody></table></>
    }
    case 'layers':
      return <><div className="sec">THE DRUMS SYSTEM</div><table className="tbl"><tbody>{layerRows.map(([a, b, mine]) => <tr key={a} className={mine ? 'mine' : ''}><th>{a}</th><td>{b}{mine && <div className="sub">← shown on this page</div>}</td></tr>)}</tbody></table></>
    case 'same':
      return <><div className="sec">SAME ON EDA AND EAD</div><table className="tbl"><tbody>{sameRows.map(([a, b]) => <tr key={a}><th>{a}</th><td>{b}</td></tr>)}</tbody></table></>
    case 'needs': {
      const ids = cablesFor(m.id, n).map((c) => c.id)
      return (
        <>
          <div className="sec">WHAT DRUMS NEEDS ON BOARD</div>
          <table className="tbl click needs">
            <tbody>{needs[m.id].map(([c, what, text, re]) => {
              const mine = ids.filter((id) => re.test(id))
              return (
                <tr key={what} onMouseEnter={() => props.setCableHover?.(mine[0])} onMouseLeave={() => props.setCableHover?.(null)} onClick={() => props.setSelCable?.(mine[0])}>
                  <th><span className="nd" style={{ background: c }} />{what}</th><td>{T(text)}</td>
                </tr>
              )
            })}</tbody>
          </table>
          {m.id === 'EAD' && <div className="hint">The cables from the engines to the AMS are the ship’s own. DRUMS needs no extra cable to the engines.</div>}
        </>
      )
    }
    case 'prosCons':
      return (
        <>
          <div className="sec">PROS AND CONS</div>
          <div className="pc">
            {prosCons.map((x) => (
              <div key={x.id} className="pc-card">
                <div className="pc-head">{x.title}{x.tag && <span className="pc-tag">{x.tag}</span>}</div>
                {x.pros.map((t) => <div key={t} className="pc-row pro"><b>+</b>{t}</div>)}
                {x.cons.map((t) => <div key={t} className="pc-row con"><b>−</b>{t}</div>)}
              </div>
            ))}
          </div>
        </>
      )
    case 'compare':
      return (
        <>
          <div className="sec">EDA VS EAD · DETAILS</div>
          <table className="tbl cmp">
            <thead><tr><th></th><th>DRUMS-EDA <span className="pc-tag">Standard</span></th><th>DRUMS-EAD</th></tr></thead>
            <tbody>{compareRows.map(([a, b, c]) => <tr key={a}><th>{a}</th><td>{T(b)}</td><td>{T(c)}</td></tr>)}</tbody>
          </table>
        </>
      )
    case 'terminals':
      return (
        <>
          <div className="sec">TERMINAL MAP · {m.terminals.length} terminals</div>
          <table className="tbl click">
            <thead><tr><th>TB</th><th>Br.</th><th>Panel side</th><th>Other side</th></tr></thead>
            <tbody>
              {m.terminals.map((t) => {
                const ends = [...t.inside, ...t.outside]
                const ws = allWires.filter((w) => w.b === `TB#${t.n}`)
                return (
                  <tr key={t.n} onMouseEnter={() => setWireHover({ terminals: [t.n], comps: ends.filter((e) => e.to).map((e) => e.to), wires: ws })} onMouseLeave={hoverOff}>
                    <td className="mono"><b>{t.label || t.n}</b></td>
                    <td>{t.bridge && <span className="br">{t.bridge}</span>}</td>
                    <td>{t.inside.map((e, i) => <End key={i} e={e} />)}</td>
                    <td>{t.outside.map((e, i) => <End key={i} e={e} />)}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </>
      )
    case 'wires':
      return (
        <>
          <div className="sec">WIRE LIST · {stepWires.length} wires</div>
          <table className="tbl click">
            <thead><tr><th>Wire</th><th>From → to</th></tr></thead>
            <tbody>
              {stepWires.map((w, i) => (
                <tr key={w.w + i} onMouseEnter={() => setWireHover({ wires: [w], terminals: w.b.startsWith('TB#') ? [Number(w.b.slice(3))] : [], comps: [w.a, w.b].filter((x) => !x.startsWith('TB#')) })} onMouseLeave={hoverOff}>
                  <td className="mono"><span className="wire" style={{ '--c': w.w.startsWith('N') ? '#1c7ed6' : w.w.startsWith('R') ? '#f08c00' : w.w.startsWith('LS') ? '#868e96' : '#e03131' }}>{w.w}</span></td>
                  <td>{w.note}{w.flag && <span className="f" title={w.flag}> ⚑</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )
    case 'ethernet':
      return (
        <>
          <div className="sec">ETHERNET MAP</div>
          <table className="tbl click">
            <thead><tr><th>Port</th><th>Device</th><th>IP</th></tr></thead>
            <tbody>
              {m.ethernet.map((e, i) => (
                <tr key={i} onMouseEnter={() => setWireHover({ comps: [e.dev, m.id === 'EDA' ? 'ES' : 'CPU'] })} onMouseLeave={hoverOff}>
                  <td className="mono">{typeof e.port === 'number' ? `ES ${e.port}` : e.port}</td>
                  <td>{e.dev} <span className="sub-i">{e.devPort}</span>{e.cable && <div className="sub">{e.cable}</div>}</td>
                  <td className="mono">{e.ip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )
    case 'rs485':
      if (!m.rsPins) return null
      return (
        <>
          <div className="sec">RS-422 · GATEWAY ↔ ENGINE ECU (TTYC-4C)</div>
          <table className="tbl click">
            <thead><tr><th>Gateway pin</th><th>Core</th><th>TB</th><th>ECU pin (terminal)</th></tr></thead>
            <tbody>
              {m.rsPins.map((p) => (
                <tr key={p.off} onMouseEnter={() => setWireHover({ terminals: m.rs485.map((r) => r.base + p.off), comps: ['DAG1', 'DAG2', 'DAG3'], wires: allWires.filter((w) => w.cat === 'rs485' && w.term === p.dagPin) })} onMouseLeave={hoverOff}>
                  <td className="mono">{p.dagPin}</td>
                  <td><span className="core" style={{ '--c': { Green: '#2f9e44', Yellow: '#f2c200', White: '#f1f3f5', Brown: '#8b5a2b' }[p.colour] || 'transparent' }} />{p.colour}</td>
                  <td className="mono">{m.rs485.map((r) => r.base + p.off).join(' / ')}</td>
                  <td className="mono">{p.jbPin} ({p.jbT})</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="hint">TB numbers are for DAG1 / DAG2 / DAG3. ECU terminals 11–15 are the same on all three engines.</div>
        </>
      )
    case 'ips':
      return (
        <>
          <div className="sec">ADDRESSES</div>
          <table className="tbl click">
            <thead><tr><th>Device</th><th>IP</th><th>Modbus</th></tr></thead>
            <tbody>
              {m.components.filter((c) => c.ip).map((c) => (
                <tr key={c.id} onClick={() => onPick(c.id)}><td>{c.id}</td><td className="mono">{c.ip}</td><td>{c.id.startsWith('DAG') ? 'slave ID 16' : c.id === 'CPU' ? 'master' : ''}</td></tr>
              ))}
            </tbody>
          </table>
        </>
      )
    case 'extPower':
      return (
        <>
          <div className="sec">SHIP POWER CONNECTIONS</div>
          <table className="tbl">
            <thead><tr><th>TB</th><th>From ship</th><th>Cable</th></tr></thead>
            <tbody>
              {m.terminals.filter((t) => t.outside.some((e) => e.ext && /TPYC/.test(e.cable))).map((t) => (
                <tr key={t.n} onMouseEnter={() => setWireHover({ terminals: [t.n] })} onMouseLeave={hoverOff}>
                  <td className="mono">{t.label || t.n}</td><td>{t.outside[0].ext}</td><td className="mono">{t.outside[0].cable}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )
    case 'ams':
      return (
        <>
          <div className="sec">AMS ADDRESSES (FROM DRAWING)</div>
          <table className="tbl"><tbody>{m.amsIps.map((ip) => <tr key={ip}><td className="mono">{ip}</td><td className="sub">machinery TBC</td></tr>)}</tbody></table>
        </>
      )
    case 'cables': {
      const cs = cablesFor(m.id, n).filter((c) => step.focus === 'all' || step.focus.includes(c.id))
      return (
        <>
          <div className="sec">CABLES IN THIS VIEW</div>
          <table className="tbl click">
            <thead><tr><th>Cable</th><th>Type</th><th>From → to</th></tr></thead>
            <tbody>{cs.map((c) => (
              <tr key={c.id} className={props.selCable === c.id ? 'hi' : ''} onMouseEnter={() => props.setCableHover?.(c.id)} onMouseLeave={() => props.setCableHover?.(null)} onClick={() => props.setSelCable?.(c.id)}>
                <td><span className="pill">{c.id}</span></td><td className="mono" style={{ fontSize: 11.5 }}>{c.type}</td>
                <td>{c.from}<div className="sub">→ {c.to}</div></td>
              </tr>))}
            </tbody>
          </table>
        </>
      )
    }
    case 'shipScope':
      return (
        <>
          <div className="sec">SHIPYARD SCOPE</div>
          <table className="tbl">
            <thead><tr><th>Supply / signal</th><th>Cable</th><th>Lands on</th></tr></thead>
            <tbody>{shipScope[m.id].map((r) => <tr key={r[0]}><td>{T(r[0])}</td><td className="mono">{T(r[1])}</td><td>{T(r[2])}</td></tr>)}</tbody>
          </table>
        </>
      )
    default:
      return null
  }
}

function End({ e }) {
  if (e.ext) return <div className="end ext">{e.ext}<span>{e.cable}</span></div>
  return (
    <div className="end">
      <span className="mono w" style={{ '--c': e.w.startsWith('N') ? '#1c7ed6' : e.w.startsWith('R') ? '#f08c00' : e.colour ? '#adb5bd' : '#e03131' }}>{e.w}</span>
      {' '}{e.to} {e.t}{e.colour && e.colour !== '—' ? ` · ${e.colour}` : ''}{e.flag && <span className="f" title={e.flag}> ⚑</span>}
    </div>
  )
}
