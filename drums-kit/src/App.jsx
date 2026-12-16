import { useEffect, useState } from 'react'
import EngineRoom from './three/EngineRoom.jsx'
import StepPanel from './ui/StepPanel.jsx'
import CableCard from './ui/CableCard.jsx'
import Overview from './ui/Overview.jsx'
import { overview, onboard, plainCable } from './data/story.js'
import { cablesFor, adaptStep, clampEngines, ENG_MIN, ENG_MAX, ENG_DEFAULT } from './data/engines.js'
import { models } from './data/model.js'

const MODES = [
  { id: 'overview', label: 'Overview', hint: 'The DRUMS system and its two on-board models, EDA and EAD, side by side' },
  { id: 'onboard', label: 'Arrangement', hint: 'Ship arrangement: where DRUMS sits and how its cables run, 3D' },
]
// The Install & connect tab was removed (EDA 2026-11-28, EAD 2026-11-29); old #…/install links open Arrangement.
const listFor = (model, mode) => (mode === 'onboard' ? onboard[model] : overview[model])
const fixMode = (mode) => (MODES.some((x) => x.id === mode) ? mode : mode === 'install' ? 'onboard' : 'overview')
function readHash() {
  const [model = 'EDA', mode = 'overview', s = ''] = location.hash.replace('#', '').split('/')
  return { model: models[model.toUpperCase()] ? model.toUpperCase() : 'EDA', mode: fixMode(mode), stepId: s }
}

export default function App() {
  const init = readHash()
  const [modelId, setModelId] = useState(init.model)
  const [mode, setMode] = useState(init.mode)
  const list = listFor(modelId, mode)
  const [idx, setIdx] = useState(() => Math.max(0, list.findIndex((s) => s.id === init.stepId)))
  const [resetN, setResetN] = useState(0)
  // on-board scene
  const [cHover, setCHover] = useState(null)
  const [cSel, setCSel] = useState(null)
  const [poster, setPoster] = useState(false)
  const [door, setDoor] = useState(false)
  const [engines, setEnginesRaw] = useState(() => { try { return clampEngines(localStorage.getItem('drums-kit:engines') ?? ENG_DEFAULT) } catch { return ENG_DEFAULT } })
  const setEngines = (v) => { const n = clampEngines(v); setEnginesRaw(n); setCSel(null); try { localStorage.setItem('drums-kit:engines', String(n)) } catch { /* private mode */ } }

  const m = models[modelId]
  const rawStep = list[Math.min(idx, list.length - 1)]
  const step = adaptStep(rawStep, engines)

  useEffect(() => { const h = `#${modelId}/${mode}/${step.id}`; if (location.hash !== h) history.replaceState(null, '', h) }, [modelId, mode, step.id])
  useEffect(() => {
    const onHash = () => {
      const h = readHash()
      const nl = listFor(h.model, h.mode)
      setModelId(h.model); setMode(h.mode); setIdx(Math.max(0, nl.findIndex((s) => s.id === h.stepId)))
    }
    addEventListener('hashchange', onHash)
    return () => removeEventListener('hashchange', onHash)
  }, [])
  useEffect(() => { setCSel(null); setCHover(null) }, [modelId, mode, idx])
  useEffect(() => {
    const k = (e) => {
      if (e.target.closest('input, select, textarea')) return
      if (e.key === 'ArrowRight') setIdx((i) => Math.min(list.length - 1, i + 1))
      if (e.key === 'ArrowLeft') setIdx((i) => Math.max(0, i - 1))
    }
    addEventListener('keydown', k)
    return () => removeEventListener('keydown', k)
  }, [list.length])

  const switchModel = (id) => {
    const nl = listFor(id, mode)
    const j = nl.findIndex((s) => s.id === step.id)
    setModelId(id); setIdx(j >= 0 ? j : 0); setDoor(false)
  }
  const switchMode = (id) => { setMode(id); setIdx(0); setPoster(false); setDoor(false) }

  const panel = (extra, more) => (
    <StepPanel
      m={m} mode={mode} step={step} idx={idx} total={list.length}
      onPrev={() => setIdx(Math.max(0, idx - 1))} onNext={() => setIdx(Math.min(list.length - 1, idx + 1))}
      extra={extra} engines={engines} {...more}
    />
  )

  let content
  if (mode === 'overview') content = <main className="body"><Overview step={step} engines={engines} />{panel()}</main>
  else if (mode === 'onboard') {
    const cables = cablesFor(modelId, engines)
    const shown = cables.find((c) => c.id === (cHover || cSel))
    const state = { hover: cHover, sel: cSel, focus: step.focus, setHover: setCHover, setSel: setCSel }
    content = (
      <main className="body">
        <section className="bench">
          <div className="bench-head">
            <div>
              <div className="bench-title">{m.title}</div>
              <div className="bench-sub">View {idx + 1} · {step.title}</div>
            </div>
            <div className="tools">
              {m.id === 'EDA' && (
                <label className={`chk${door ? ' on' : ''}`}><input type="checkbox" checked={door} onChange={(e) => { setDoor(e.target.checked); if (e.target.checked) setPoster(false) }} />Open cabinet door</label>
              )}
              <button className={poster ? 'on' : ''} onClick={() => { setPoster((v) => !v); setDoor(false) }}>Poster view</button>
              {poster && <button onClick={() => savePoster(m)}>Save PNG</button>}
              <button onClick={() => setResetN((n) => n + 1)}>Reset view</button>
            </div>
          </div>
          <div className="canvas-wrap er-wrap">
            <EngineRoom m={m} step={step} state={state} poster={poster} resetN={resetN} doorOpen={door} engines={engines} />
            <div className="er-key">
              <span><i style={{ background: '#f2b705' }} />{m.id === 'EDA' ? 'Engine data' : 'Engine data to AMS (ship’s cables)'}</span>
              <span><i style={{ background: '#e5484d' }} />Power</span>
              <span><i style={{ background: '#2f8ff0' }} />Network</span>
            </div>
            {shown && (
              <div className="er-tip">
                <b>{plainCable(m.id, shown).name}</b>
                <span>{plainCable(m.id, shown).text}</span>
              </div>
            )}
            <div className="legend">Drag to orbit · scroll to zoom · right-drag to pan · click a cable for details</div>
          </div>
        </section>
        {panel(
          cSel && shown && shown.id === cSel ? <CableCard cable={shown} modelId={m.id} /> : null,
          { selCable: cSel, setSelCable: setCSel, setCableHover: setCHover },
        )}
      </main>
    )
  }

  return (
    <div className="app">
      <header className="top">
        <div className="brand">
          <img src="drums-logo.png" alt="" />
        </div>
        {mode !== 'overview' && <div className="model-switch model-sel">
          <span>MODEL</span>
          {Object.values(models).map((x) => (
            <button key={x.id} className={modelId === x.id ? 'on' : ''} onClick={() => switchModel(x.id)}>{x.id}</button>
          ))}
        </div>}
        <nav className="modes">
          {MODES.map((x) => (
            <button key={x.id} className={mode === x.id ? 'on' : ''} onClick={() => switchMode(x.id)} title={x.hint}>{x.label}</button>
          ))}
        </nav>
        <div className="model-switch eng-count" title="Number of generator engines (DG) on the vessel">
          <span>ENGINES</span>
          <button onClick={() => setEngines(engines - 1)} disabled={engines <= ENG_MIN} aria-label="Fewer engines">−</button>
          <input type="number" min={ENG_MIN} max={ENG_MAX} value={engines} onFocus={(e) => e.target.select()} onChange={(e) => e.target.value !== '' && setEngines(e.target.value)} aria-label="Number of engines" />
          <button onClick={() => setEngines(engines + 1)} disabled={engines >= ENG_MAX} aria-label="More engines">+</button>
        </div>
        <div className="draft">Version 1.0</div>
      </header>

      {content}

      <footer className="strip">
        {list.map((s, i) => (
          <button key={s.id} className={i === idx ? 'on' : i < idx ? 'done' : ''} onClick={() => setIdx(i)}>
            <b>{String(i + 1).padStart(2, '0')}</b><span>{s.title}</span>
          </button>
        ))}
      </footer>
    </div>
  )
}

// poster: the current WebGL frame with a title bar, saved as PNG
function savePoster(m) {
  const src = document.querySelector('.er-wrap canvas')
  if (!src) return
  const pad = 40, head = 120, foot = 60
  const c = document.createElement('canvas')
  c.width = src.width + pad * 2; c.height = src.height + head + foot
  const x = c.getContext('2d')
  x.fillStyle = '#ffffff'; x.fillRect(0, 0, c.width, c.height)
  x.fillStyle = '#08111b'; x.font = '800 44px Inter, Segoe UI, Arial'; x.fillText(`${m.title} — how DRUMS is installed on board`, pad, 64)
  x.fillStyle = '#5d738a'; x.font = '400 24px Inter, Segoe UI, Arial'
  x.fillText(m.id === 'EDA' ? 'Yellow: engine data · Red: main and backup power · Blue: network (internet, AMS)' : 'Yellow: engine data to the AMS (ship’s cables) · Red: main and backup power · Blue: network (internet, AMS)', pad, 100)
  x.drawImage(src, pad, head)
  x.fillStyle = '#8aa0b6'; x.font = '400 20px Inter, Segoe UI, Arial'
  x.fillText('Daikai Engineering Pte Ltd · DRUMS · illustrative layout, not to scale', pad, c.height - 24)
  const a = document.createElement('a')
  a.href = c.toDataURL('image/png'); a.download = `DRUMS-${m.id}-on-board-poster.png`; a.click()
}

