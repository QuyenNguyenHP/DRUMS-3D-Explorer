// Combined picture for customers: DRUMS-EDA and DRUMS-EAD on board, the shared DRUMS platform on shore.
const CY = '#19d3ff', AM = '#ff7a1a', YE = '#f5d90a', RD = '#ff4d4f', TX = '#dce7f2', MU = '#8aa0b6', CARD = '#101d2c', LN = '#2a4260'

function Node({ id, on, x, y, w, h, title, sub, extra, children }) {
  const up = extra ? 16 : 0
  return (
    <g className={`ov-node ${on(id) ? '' : 'dim'}`}>
      <rect x={x} y={y} width={w} height={h} rx={14} fill={CARD} stroke={on(id) ? CY : LN} strokeWidth={on(id) ? 1.8 : 1.2} />
      {children}
      <text x={x + w / 2} y={y + h - 34 - up} textAnchor="middle" fill={TX} fontSize={17} fontWeight={800}>{title}</text>
      <text x={x + w / 2} y={y + h - 14 - up} textAnchor="middle" fill={MU} fontSize={12.5}>{sub}</text>
      {extra && <text x={x + w / 2} y={y + h - 12} textAnchor="middle" fill={RD} fontSize={12} fontWeight={700}>{extra}</text>}
    </g>
  )
}
function Link({ id, on, d, label, lx, ly, color = CY, sub }) {
  return (
    <g className={`ov-link ${on(id) ? '' : 'dim'}`}>
      <path d={d} fill="none" stroke={LN} strokeWidth={6} strokeLinecap="round" />
      <path d={d} fill="none" stroke={color} strokeWidth={2.6} strokeDasharray="8 10" className="flow" markerEnd={`url(#ovArr${color.slice(1)})`} />
      {label && <text x={lx} y={ly} textAnchor="middle" fill={TX} fontSize={12.5} fontWeight={700} className="ov-lbl">{label}</text>}
      {sub && <text x={lx} y={ly + 16} textAnchor="middle" fill={MU} fontSize={11.5} className="ov-lbl">{sub}</text>}
    </g>
  )
}
const Img = ({ href, x, y, w, h, r = 10, id }) => (
  <g>
    <defs><clipPath id={id}><rect x={x} y={y} width={w} height={h} rx={r} /></clipPath></defs>
    <image href={href} x={x} y={y} width={w} height={h} preserveAspectRatio="xMidYMid slice" clipPath={`url(#${id})`} />
  </g>
)

// ---- line-art illustrations, same style as the AMS console
const F = '#1b2a3b', F2 = '#22344a'
function GensetArt({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
      {/* skid */}
      <rect x={4} y={118} width={222} height={14} rx={2} fill={F2} stroke={LN} />
      {/* turbocharger + exhaust */}
      <rect x={20} y={6} width={14} height={22} fill={F} stroke={LN} />
      <circle cx={27} cy={42} r={18} fill={F} stroke={CY} strokeWidth={1.2} />
      <circle cx={27} cy={42} r={6} fill="none" stroke={CY} strokeWidth={1} />
      {/* engine block */}
      <path d="M44 40 H150 V118 H40 V60 Z" fill={F} stroke={CY} strokeWidth={1.2} />
      {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={50 + i * 16.5} y={26} width={13} height={14} rx={2} fill={F2} stroke={CY} strokeWidth={1} />)}
      <path d="M48 60 H146 M48 84 H146" stroke={LN} strokeWidth={1.5} />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={52 + i * 19} y={92} width={14} height={18} rx={3} fill="none" stroke={LN} />)}
      {/* alternator */}
      <rect x={156} y={44} width={66} height={74} rx={6} fill={F} stroke={CY} strokeWidth={1.2} />
      <rect x={172} y={30} width={34} height={14} rx={2} fill={F2} stroke={LN} />
      <path d="M150 70 H156 M150 96 H156" stroke={CY} strokeWidth={1.2} />
      {/* ECU */}
      <rect x={118} y={64} width={26} height={18} rx={2} fill="#0c3b52" stroke={AM} strokeWidth={1.4} />
      <text x={131} y={77} textAnchor="middle" fill={AM} fontSize={9} fontWeight={800}>ECU</text>
    </g>
  )
}
function CabinetArt({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={0} y={0} width={130} height={196} rx={6} fill={F2} stroke={CY} strokeWidth={1.4} />
      <rect x={8} y={8} width={114} height={180} rx={4} fill={F} stroke={LN} />
      {['#fff6dc', '#3ddc84', '#3ddc84'].map((c, i) => <circle key={i} cx={40 + i * 25} cy={32} r={7} fill={c} opacity={0.9} />)}
      <rect x={25} y={56} width={80} height={56} rx={4} fill="#0c3b52" stroke={CY} strokeWidth={1.2} />
      <path d="M33 100 l14 -14 l10 7 l14 -18 l12 9 l14 -10" fill="none" stroke={CY} strokeWidth={1.4} />
      <text x={65} y={140} textAnchor="middle" fill={TX} fontSize={13} fontWeight={800} letterSpacing="0.2em">DRUMS</text>
      <rect x={114} y={84} width={5} height={28} rx={2} fill={LN} />
      <rect x={18} y={196} width={94} height={10} rx={2} fill="#3d7fd6" opacity={0.8} />
      <text x={65} y={226} textAnchor="middle" fill={MU} fontSize={11}>cable entry (bottom)</text>
    </g>
  )
}
function PlateArt({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={0} y={0} width={170} height={170} rx={10} fill={F2} stroke={CY} strokeWidth={1.4} />
      {[[10, 10], [150, 10], [10, 150], [150, 150]].map(([a, b], i) => <circle key={i} cx={a + 5} cy={b + 5} r={4} fill="none" stroke={LN} />)}
      <rect x={18} y={56} width={134} height={6} fill={LN} />
      {[[24, 'SW'], [44, 'ECB'], [62, 'PS'], [92, 'CPU'], [124, 'ES']].map(([dx, l], i) => (
        <g key={l}>
          <rect x={dx} y={28} width={[16, 14, 26, 28, 24][i]} height={64} rx={2} fill={l === 'CPU' ? '#0c3b52' : F} stroke={l === 'CPU' ? CY : LN} strokeWidth={1.1} />
          <text x={dx + [8, 7, 13, 14, 12][i]} y={104} textAnchor="middle" fill={MU} fontSize={8.5}>{l}</text>
        </g>
      ))}
      <rect x={30} y={120} width={110} height={22} rx={2} fill={F} stroke={AM} strokeWidth={1.1} />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <rect key={i} x={36 + i * 13} y={125} width={8} height={12} fill="none" stroke={AM} strokeWidth={0.8} />)}
    </g>
  )
}

// ---- small art for the combined view
function AmsArt({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={150} height={112} rx={8} fill={F} stroke={LN} />
      {[0, 1, 2].map((i) => <rect key={i} x={10 + i * 45} y={12} width={39} height={28} rx={3} fill="#0c3b52" stroke={CY} strokeWidth={0.8} />)}
      {[0, 1, 2].map((i) => <path key={i} d={`M${14 + i * 45} 34 l8 -8 l6 4 l10 -12`} fill="none" stroke={CY} strokeWidth={1} opacity={0.8} />)}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <circle key={i} cx={20 + (i % 4) * 37} cy={60 + Math.floor(i / 4) * 26} r={6.5} fill={i === 2 ? '#ff5a5a' : '#3ddc84'} opacity={0.85} />)}
    </g>
  )
}
function AiArt({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`} fill="none">
      <rect width={100} height={70} rx={6} fill={F} stroke={LN} />
      {[18, 32, 24, 44, 38].map((h, i) => <rect key={i} x={10 + i * 13} y={60 - h} width={8} height={h} rx={1.5} fill={i === 3 ? AM : '#2a4260'} />)}
      <path d="M10 30 L30 22 L50 26 L70 10 L90 14" stroke={CY} strokeWidth={1.6} />
      <path d="M118 6 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4 z" fill={CY} opacity={0.9} />
      <path d="M132 40 l2.5 6 l6 2.5 l-6 2.5 l-2.5 6 l-2.5 -6 l-6 -2.5 l6 -2.5 z" fill={AM} opacity={0.9} />
    </g>
  )
}
// lane = one on-board model
function Lane({ y, h, sel, title, sub, tag }) {
  const tw = title.length * 11.2
  const subX = 60 + tw + 12 + (tag ? 86 : 0)
  return (
    <g className="ov-lane">
      <rect x={40} y={y} width={700} height={h} rx={14} fill={sel ? 'rgba(25,211,255,0.05)' : 'rgba(255,255,255,0.01)'} stroke={sel ? CY : LN} strokeWidth={sel ? 1.6 : 1} />
      <text x={60} y={y + 28} fill={sel ? CY : TX} fontSize={16} fontWeight={800} letterSpacing="0.04em">{title}</text>
      {tag && <g transform={`translate(${60 + tw + 10} ${y + 13})`}>
        <rect width={76} height={20} rx={10} fill="rgba(61,220,132,0.15)" stroke="#3ddc84" />
        <text x={38} y={14} textAnchor="middle" fill="#3ddc84" fontSize={11} fontWeight={800} letterSpacing="0.08em">STANDARD</text>
      </g>}
      <text x={subX} y={y + 28} fill={MU} fontSize={13.5}>{sub}</text>
    </g>
  )
}
export default function Overview({ step, engines: n = 3 }) {
  const dgTitle = n <= 3 ? Array.from({ length: n }, (_, i) => `DG#${i + 1}`).join(' · ') : `DG#1 … DG#${n}`
  const dgSub = `${n} engines, ECU 1–${n}`
  const on = (id) => step.hi === 'all' || step.hi.includes(id)
  return (
    <section className="bench">
      <div className="bench-head">
        <div>
          <div className="bench-title">DRUMS — one system, two on-board models</div>
          <div className="bench-sub">On board: DRUMS hardware (EDA or EAD) · On shore: the DRUMS platform</div>
        </div>
      </div>
      <div className="canvas-wrap ov-wrap">
        <svg viewBox="0 0 1400 800" className="ov-svg" fontFamily="Inter, 'Segoe UI', sans-serif">
          <defs>
            {[CY, AM, YE, RD].map((c) => (
              <marker key={c} id={`ovArr${c.slice(1)}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill={c} /></marker>
            ))}
          </defs>
          {/* zones */}
          <rect x={20} y={30} width={900} height={750} rx={18} fill="rgba(25,211,255,0.03)" stroke={LN} strokeDasharray="8 6" />
          <text x={44} y={62} fill={CY} fontSize={14} fontWeight={800} letterSpacing="0.16em">ON BOARD · DRUMS HARDWARE</text>
          <rect x={950} y={30} width={430} height={750} rx={18} fill="rgba(255,176,46,0.03)" stroke={LN} strokeDasharray="8 6" />
          <text x={974} y={62} fill={AM} fontSize={14} fontWeight={800} letterSpacing="0.16em">ON SHORE · DRUMS PLATFORM</text>

          {/* line colour legend */}
          <g transform="translate(420 58)" fontSize={12}>
            {[[RD, '24 VDC power', 0], [YE, 'RS-422', 120], [CY, 'Ethernet / Modbus TCP', 210], [AM, 'Data to shore', 390]].map(([c, t, dx]) => (
              <g key={t} transform={`translate(${dx} 0)`}>
                <path d="M0 -4 H24" stroke={c} strokeWidth={3} strokeDasharray="6 5" /><text x={31} y={0} fill={TX}>{t}</text>
              </g>
            ))}
          </g>

          {/* ---- EDA lane ---- */}
          <Lane y={80} h={335} sel={on('eda-lane')} title="DRUMS-EDA" sub="reads each engine directly" tag />
          <Node id="eda-src" on={on} x={55} y={125} w={225} h={225} title={dgTitle} sub={dgSub}>
            <g transform="translate(70 148) scale(0.86)"><GensetArt x={0} y={0} /></g>
          </Node>
          <Node id="eda-ams" on={on} x={325} y={250} w={170} h={150} title="AMS" sub="gets data from DRUMS">
            <g transform="translate(355 264) scale(0.73)"><AmsArt x={0} y={0} /></g>
          </Node>
          <Node id="eda-drums" on={on} x={540} y={90} w={185} h={320} title="DRUMS-EDA" sub="wall cabinet · ECR" extra="24 VDC primary + backup">
            <CabinetArt x={567} y={104} />
          </Node>
          <Link id="l-eda-src" on={on} d="M280 190 H532" label={`RS-422 · ${n} new cables`} lx={408} ly={172} color={YE} />
          <Link id="l-eda-ams" on={on} d="M540 325 H503" label="Modbus TCP" lx={517} ly={300} />
          <Link id="l-eda-net" on={on} d="M725 245 H835 V322" label="Ethernet" lx={782} ly={232} />

          {/* ---- EAD lane ---- */}
          <Lane y={435} h={330} sel={on('ead-lane')} title="DRUMS-EAD" sub="reads the engines through the AMS" />
          <Node id="ead-src" on={on} x={55} y={500} w={225} h={225} title={dgTitle} sub={dgSub}>
            <g transform="translate(70 523) scale(0.86)"><GensetArt x={0} y={0} /></g>
          </Node>
          <Node id="ead-ams" on={on} x={325} y={500} w={170} h={225} title="AMS" sub="alarm & monitoring">
            <g transform="translate(335 530) scale(1)"><AmsArt x={0} y={0} /></g>
          </Node>
          <Node id="ead-drums" on={on} x={540} y={470} w={185} h={290} title="DRUMS-EAD" sub="plate in AMS console" extra="24 VDC primary + backup">
            <PlateArt x={548} y={490} />
          </Node>
          <Link id="l-ead-src" on={on} d="M280 600 H317" label="RS-422" lx={302} ly={578} color={YE} />
          <Link id="l-ead-ams" on={on} d="M495 600 H532" label="Modbus TCP" lx={517} ly={578} />
          <Link id="l-ead-net" on={on} d="M725 600 H835 V528" label="Ethernet" lx={782} ly={588} />

          {/* vessel internet, shared */}
          <Node id="net" on={on} x={765} y={330} w={140} h={190} title="Vessel internet" sub="server rack">
            <g transform="translate(795 345)">
              <rect width={80} height={105} rx={6} fill="#1b2a3b" stroke={LN} />
              {[0, 1, 2, 3].map((i) => <g key={i}><rect x={8} y={9 + i * 24} width={64} height={15} rx={2} fill="#0d1825" stroke={LN} /><circle cx={64} cy={16.5 + i * 24} r={2.5} fill="#3ddc84" /></g>)}
            </g>
          </Node>

          {/* key messages */}
          <g className={`ov-node ${on('keys') ? '' : 'dim'}`} transform="translate(770 650)" fontSize={12.5}>
            {['Reads only', 'Records offline', 'Encrypted'].map((t, i) => (
              <g key={t} transform={`translate(0 ${i * 26})`}>
                <circle cx={6} cy={-4} r={4.5} fill={CY} /><text x={17} y={0} fill={TX}>{t}</text>
              </g>
            ))}
          </g>

          {/* ---- shore ---- */}
          <Node id="server" on={on} x={975} y={90} w={175} h={190} title="Daikai server" sub="secure storage">
            <g transform="translate(1027 110)">
              {[0, 1, 2].map((i) => <g key={i}><rect y={i * 30} width={70} height={24} rx={4} fill="#1b2a3b" stroke={AM} strokeWidth={1.2} /><circle cx={58} cy={12 + i * 30} r={3} fill={AM} /></g>)}
            </g>
          </Node>
          <Node id="ai" on={on} x={1185} y={90} w={175} h={190} title="Analysis & AI" sub="trends · early warnings">
            <AiArt x={1200} y={118} />
          </Node>
          <Node id="web" on={on} x={975} y={320} w={385} h={260} title="DRUMS web dashboard" sub="fleet overview · engine pages · history graphs">
            <Img id="ovDash" href="photos/dashboard.jpg" x={989} y={334} w={357} h={170} r={8} />
          </Node>
          <Node id="user" on={on} x={975} y={620} w={385} h={140} title="Owners · superintendents · Daikai" sub="any browser, anywhere">
            <g transform="translate(1167 650)" fill="none" stroke={TX} strokeWidth={2}>
              {[-60, 0, 60].map((dx) => <g key={dx} transform={`translate(${dx} 0)`}><circle cx={0} cy={0} r={11} /><path d="M-20 34 c0 -18 40 -18 40 0" /></g>)}
            </g>
          </Node>

          <Link id="l-cloud" on={on} d="M905 425 H935 V185 H967" label="encrypted files" sub="over the internet" lx={884} ly={290} color={AM} />
          <Link id="l-ai" on={on} d="M1150 185 H1177" color={AM} />
          <Link id="l-web" on={on} d="M1062 280 V312" color={AM} />
          <Link id="l-user" on={on} d="M1167 580 V612" color={AM} />
        </svg>
      </div>
    </section>
  )
}
