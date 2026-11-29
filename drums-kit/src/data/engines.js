// Number of generator engines on the vessel (user input, 2–6, default 3).
// The drawings are for 3 engines; texts, cable lists and the On board scene follow the chosen number.
import { drawingSheets, rsCores, offs } from './drawings.js'

export const ENG_MIN = 2, ENG_MAX = 6, ENG_DEFAULT = 3
export const clampEngines = (n) => Math.min(ENG_MAX, Math.max(ENG_MIN, Math.round(Number(n)) || ENG_DEFAULT))

const WORD = { 2: 'two', 3: 'three', 4: 'four', 5: 'five', 6: 'six' }
const tbEnd = (n) => 32 + 5 * n

// Rewrite the 3-engine wording of the drawings for n engines.
export function engText(s, n) {
  if (typeof s !== 'string' || n === 3) return s
  const tbc = n > 3 ? ' (TBC)' : ''
  return s
    .replace(/DG#1–3/g, `DG#1–${n}`)
    .replace(/ECU 1–3/g, `ECU 1–${n}`)
    .replace(/DAG1–3/g, `DAG1–${n}`)
    .replace(/DAG \.11–\.13/g, n > 3 ? `DAG .11–.13 + ${n - 3} more (TBC)` : `DAG .11–.${10 + n}`)
    .replace(/three (generator engines|engines|data gateways|gateways)/g, (_, w) => `${WORD[n]} ${w}`)
    .replace(/\b3 × (RS-422|TTYC-4C)/g, `${n} × $1`)
    .replace(/TTYC-4C ×3/g, `TTYC-4C ×${n}`)
    .replace(/(terminals?|Terminals) 33–47/g, `$1 33–${tbEnd(n)}${tbc}`)
}

// Engine RS-422 cables for EDA (DRUMS reads each ECU through its own gateway)
const engCable = (i) => {
  const k = i + 1, base = 33 + 5 * i, extra = i >= 3
  return {
    id: `ENG${k}`, type: 'TTYC-4C', from: `ECU ${k} (DG#${k}), terminals 11–15`,
    to: `DRUMS TB ${base}–${base + 4} (DAG${k})${extra ? ' (TBC)' : ''}`,
    use: `RS-422 Modbus RTU, DAG${k} slave ID 16, ${extra ? 'IP TBC' : `192.168.100.${10 + k}`}`,
    cores: offs(base, rsCores(String(k))),
  }
}
// Existing vessel cabling ECU → AMS for EAD (shown in the scene only)
const dgCable = (i) => ({
  id: `DG${i + 1}`, type: "RS-422, vessel's cabling (by others)", from: `ECU ${i + 1} (DG#${i + 1})`, to: 'AMS (in the AMS console)',
  use: 'Existing RS-422 engine monitoring link to the AMS. Not DRUMS scope.',
})
const range = (n) => Array.from({ length: n }, (_, i) => i)

export function cablesFor(modelId, n) {
  const base = drawingSheets[modelId][0].cables
  if (modelId === 'EDA') return [...range(n).map(engCable), ...base.filter((c) => !/^ENG\d$/.test(c.id))]
  return [...base, ...range(n).map(dgCable)]
}

// A step adapted to n engines: texts, and engine cable focus lists
export function adaptStep(step, n) {
  if (n === 3) return step
  let focus = step.focus
  if (Array.isArray(focus)) {
    const pre = focus.find((id) => /^(ENG|DG)\d$/.test(id))?.replace(/\d$/, '')
    if (pre) focus = [...focus.filter((id) => !/^(ENG|DG)\d$/.test(id)), ...range(n).map((i) => `${pre}${i + 1}`)]
  }
  return {
    ...step, focus,
    title: engText(step.title, n),
    body: step.body.map((p) => engText(p, n)),
    flag: step.flag && engText(step.flag, n),
  }
}

export const engineNote = (modelId, n) => (modelId === 'EDA' && n !== 3
  ? `The DRUMS-EDA drawing is for 3 engines (3 gateways, terminals 33–47). With ${n} engines the cabinet needs one gateway per engine${n > 3 ? '; terminal numbers and IP addresses beyond DAG3 are to be confirmed' : ''}. The cabinet in the 3D view shows the 3-engine reference panel.`
  : null)
