import { CORE } from '../data/drawings.js'

// cable details (type, both ends, cores) shown in the side panel
export default function CableCard({ cable }) {
  return (
    <div className="sim">
      <div className="sim-head"><span className="dot" />CABLE {cable.id} · {cable.type}</div>
      <div className="end">{cable.from} <b style={{ color: 'var(--cyan)' }}>→</b> {cable.to}</div>
      <div className="hint">{cable.use}</div>
      {cable.cores && (
        <table className="tbl" style={{ marginTop: 8 }}>
          <thead><tr><th>Core</th><th>Ship side</th><th>DRUMS side</th></tr></thead>
          <tbody>{cable.cores.map((k, i) => (
            <tr key={i}>
              <td>{CORE[k.colour] ? <><span className="core" style={{ '--c': CORE[k.colour] }} />{k.colour === '—' ? 'SG' : k.colour}</> : <b>{k.colour}</b>}</td>
              <td className="mono" style={{ fontSize: 11.5 }}>{k.a}</td>
              <td className="mono" style={{ fontSize: 11.5 }}>{k.b}</td>
            </tr>))}
          </tbody>
        </table>
      )}
    </div>
  )
}
