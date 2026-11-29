import EDA from './eda.js'
import EAD from './ead.js'

export const models = { EDA, EAD }
export const STAGES = ['enclosure', 'rails', 'power', 'devices', 'terminal']

const isIndicator = (w) => /^R\d/.test(w) || ['P105', 'N105', 'LS100', 'LS101'].includes(w)

// Flatten terminals + direct wires into one wire list with endpoints and a category.
export function wireList(m) {
  const out = []
  for (const t of m.terminals) {
    const tLabel = t.label || String(t.n)
    for (const side of [t.inside, t.outside]) {
      for (const e of side) {
        if (!e.w) continue
        const rs = m.id === 'EDA' && t.n >= 33
        out.push({
          w: e.w, a: e.to, b: `TB#${t.n}`, term: e.t, tb: tLabel, colour: e.colour, flag: e.flag,
          cat: rs ? 'rs485' : isIndicator(e.w) ? 'indicator' : 'power',
          note: `${e.to} ${e.t} ↔ TB ${tLabel}`,
        })
      }
    }
  }
  for (const d of m.directWires) {
    out.push({ w: d.w, a: d.a, b: d.b, note: d.note, cat: isIndicator(d.w) ? 'indicator' : 'power' })
  }
  return out
}

export const compById = (m, id) => m.components.find((c) => c.id === id)

// ---------- power simulation ----------
export function powerState(modelId, s) {
  if (modelId === 'EAD') {
    const on = s.ups && s.sw1 && s.ecb1
    return {
      on, powered: { SW1: s.ups, ECB1: s.ups && s.sw1, PS: on, F1: on, RF: on, CPU: on, ES: on },
      lamps: {},
      log: on ? ['24 V present: CPU and switch running.'] : [!s.ups ? 'No primary supply at terminals + / −.' : !s.sw1 ? 'SW1 is open.' : 'ECB1 is off or tripped.', 'CPU and switch are off.'],
    }
  }
  const b1 = s.ups && s.sw1 && s.ecb1
  const b2 = s.bat && s.sw2 && s.ecb2
  const rdOut = b1 || b2
  const r1 = rdOut && b1
  const r2 = rdOut && b2
  const lamp = (r) => (!rdOut ? 'off' : r ? 'green' : 'red')
  const dag = b1 || b2
  const log = []
  if (!rdOut) log.push('No supply reaches the redundancy module. Everything is off.')
  else {
    log.push(`RD output on (IN1 ${b1 ? 'OK' : 'lost'}, IN2 ${b2 ? 'OK' : 'lost'}). PL1 on.`)
    log.push(`DC_OK1 ${b1 ? 'closed → R1 energised → PL2 X2' : 'open → R1 released → PL2 X1'}.`)
    log.push(`DC_OK2 ${b2 ? 'closed → R2 energised → PL3 X2' : 'open → R2 released → PL3 X1'}.`)
    log.push(`Gateways and switch: V1 ${b1 ? 'on' : 'off'}, V2 ${b2 ? 'on' : 'off'} → ${dag ? 'running' : 'off'}.`)
    log.push('CPU, HMI and USB hub run from RF3 → running.')
  }
  return {
    on: rdOut,
    powered: {
      SW1: s.ups, SW2: s.bat, F1: s.ups && s.sw1, F2: s.bat && s.sw2, ECB1: s.ups && s.sw1, ECB2: s.bat && s.sw2,
      PS: b1, RF1: b1, RF2: b2, RD: rdOut, RF3: rdOut, R1: r1, R2: r2,
      DAG1: dag, DAG2: dag, DAG3: dag, ES: dag, CPU: rdOut, HMI: rdOut, USB: rdOut,
    },
    lamps: { PL1: rdOut ? 'white' : 'off', PL2: lamp(r1), PL3: lamp(r2) },
    log,
  }
}

export const defaultPower = { ups: true, bat: true, sw1: true, sw2: true, ecb1: true, ecb2: true }
