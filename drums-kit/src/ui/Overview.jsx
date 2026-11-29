// End-to-end picture for customers: source → DRUMS → vessel internet → Daikai server → dashboard → users.
const CY = '#19d3ff', AM = '#ff7a1a', YE = '#f5d90a', RD = '#ff4d4f', TX = '#dce7f2', MU = '#8aa0b6', CARD = '#101d2c', LN = '#2a4260'

function Node({ id, on, x, y, w, h, title, sub, children }) {
  return (
    <g className={`ov-node ${on(id) ? '' : 'dim'}`}>
      <rect x={x} y={y} width={w} height={h} rx={14} fill={CARD} stroke={on(id) ? CY : LN} strokeWidth={on(id) ? 1.8 : 1.2} />
      {children}
      <text x={x + w / 2} y={y + h - 34} textAnchor="middle" fill={TX} fontSize={17} fontWeight={800}>{title}</text>
      <text x={x + w / 2} y={y + h - 14} textAnchor="middle" fill={MU} fontSize={12.5}>{sub}</text>
    </g>
  )
}
function Link({ id, on, d, label, lx, ly, color = CY, sub }) {
  return (
    <g className={`ov-link ${on(id) ? '' : 'dim'}`}>
      <path d={d} fill="none" stroke={LN} strokeWidth={6} strokeLinecap="round" />
      <path d={d} fill="none" stroke={color} strokeWidth={2.6} strokeDasharray="8 10" className="flow" markerEnd={`url(#ovArr${color.slice(1)})`} />
      {label && <text x={lx} y={ly} textAnchor="middle" fill={TX} fontSize={12.5} fontWeight={700}>{label}</text>}
      {sub && <text x={lx} y={ly + 16} textAnchor="middle" fill={MU} fontSize={11.5}>{sub}</text>}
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

export default function Overview({ m, step, engines: n = 3 }) {
  const eda = m.id === 'EDA'
  const dgTitle = n <= 3 ? Array.from({ length: n }, (_, i) => `DG#${i + 1}`).join(' · ') : `DG#1 … DG#${n}  (${n} engines)`
  const dgSub = `engine control unit (ECU 1–${n})`
  const on = (id) => step.hi === 'all' || step.hi.includes(id)
  return (
    <section className="bench">
      <div className="bench-head">
        <div>
          <div className="bench-title">{m.title} Topology</div>
        </div>
      </div>
      <div className="canvas-wrap ov-wrap">
        <svg viewBox="0 0 1400 780" className="ov-svg" fontFamily="Inter, 'Segoe UI', sans-serif">
          <defs>
            {[CY, AM, YE, RD].map((c) => (
              <marker key={c} id={`ovArr${c.slice(1)}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill={c} /></marker>
            ))}
          </defs>
          {/* zones */}
          <rect x={20} y={30} width={900} height={730} rx={18} fill="rgba(25,211,255,0.03)" stroke={LN} strokeDasharray="8 6" />
          <text x={44} y={62} fill={CY} fontSize={14} fontWeight={800} letterSpacing="0.16em">ON BOARD — ENGINE ROOM & ECR</text>
          <rect x={950} y={30} width={430} height={730} rx={18} fill="rgba(255,176,46,0.03)" stroke={LN} strokeDasharray="8 6" />
          <text x={974} y={62} fill={AM} fontSize={14} fontWeight={800} letterSpacing="0.16em">ON SHORE</text>

          {/* source */}
          <Node id="src" on={on} x={50} y={110} w={250} h={240} title={eda ? dgTitle : 'AMS'} sub={eda ? dgSub : 'alarm & monitoring system'}>
            {eda
              ? <GensetArt x={60} y={128} />
              : <g transform="translate(95 128)">
                <rect width={160} height={130} rx={8} fill="#1b2a3b" stroke={LN} />
                {[0, 1, 2].map((i) => <rect key={i} x={12 + i * 48} y={14} width={40} height={30} rx={3} fill="#0c3b52" stroke={CY} strokeWidth={0.8} />)}
                {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <circle key={i} cx={20 + (i % 4) * 40} cy={70 + Math.floor(i / 4) * 28} r={7} fill={i === 2 ? '#ff5a5a' : '#3ddc84'} opacity={0.85} />)}
              </g>}
          </Node>
          {!eda && (
            <Node id="src" on={on} x={50} y={430} w={250} h={230} title={dgTitle} sub={dgSub}>
              <GensetArt x={60} y={446} />
            </Node>
          )}
          {eda && (
            <Node id="src" on={(id) => on('l-ams') || on(id)} x={50} y={410} w={250} h={210} title="AMS" sub="alarm & monitoring system">
              {/* AMS console: four monitors on a sloped panel, desk below */}
              <g transform="translate(83 426)">
                <path d="M8 0 H176 L184 62 H0 Z" fill="#1b2a3b" stroke={LN} />
                {[0, 1, 2, 3].map((i) => (
                  <g key={i}>
                    <rect x={12 + i * 42} y={8} width={36} height={26} rx={2} fill="#0c3b52" stroke={CY} strokeWidth={0.8} />
                    <path d={`M${16 + i * 42} 28 l8 -8 l6 4 l10 -12`} fill="none" stroke={CY} strokeWidth={1} opacity={0.8} />
                  </g>
                ))}
                {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <circle key={i} cx={20 + i * 21} cy={48} r={3.2} fill={i === 5 ? '#ff5a5a' : '#3ddc84'} opacity={0.85} />)}
                <rect x={-4} y={62} width={192} height={60} rx={3} fill="#22344a" stroke={LN} />
                <path d="M20 78 H70 M20 90 H60 M114 78 H164 M114 90 H154" stroke={LN} strokeWidth={2} />
              </g>
            </Node>
          )}

          {/* DRUMS */}
          <Node id="drums" on={on} x={380} y={90} w={250} h={340} title="DRUMS" sub={eda ? 'wall cabinet in the ECR' : 'plate inside the ECR console'}>
            {eda ? <CabinetArt x={440} y={108} /> : <PlateArt x={420} y={118} />}
          </Node>
          <Node id="power" on={on} x={380} y={560} w={250} h={110} title="Primary + backup" sub="24 VDC / 6 A each">
            <g transform="translate(482 572)"><rect width={46} height={30} rx={4} fill="none" stroke={RD} strokeWidth={2} /><path d="M46 10 h5 v10 h-5" fill="none" stroke={RD} strokeWidth={2} /><path d="M20 6 l-6 10 h8 l-6 10" fill="none" stroke={RD} strokeWidth={2} /></g>
          </Node>

          {/* vessel internet */}
          <Node id="net" on={on} x={710} y={150} w={180} h={200} title="Vessel internet" sub={eda ? 'network server rack' : 'ship network'}>
            <g transform="translate(760 170)">
              <rect width={80} height={110} rx={6} fill="#1b2a3b" stroke={LN} />
              {[0, 1, 2, 3].map((i) => <g key={i}><rect x={8} y={10 + i * 25} width={64} height={16} rx={2} fill="#0d1825" stroke={LN} /><circle cx={64} cy={18 + i * 25} r={2.5} fill="#3ddc84" /></g>)}
            </g>
          </Node>

          {/* shore */}
          <Node id="server" on={on} x={990} y={110} w={170} h={200} title="Daikai server" sub="secure storage">
            <g transform="translate(1040 130)">
              {[0, 1, 2].map((i) => <g key={i}><rect y={i * 32} width={70} height={26} rx={4} fill="#1b2a3b" stroke={AM} strokeWidth={1.2} /><circle cx={58} cy={13 + i * 32} r={3} fill={AM} /></g>)}
            </g>
          </Node>
          <Node id="user" on={on} x={1190} y={110} w={170} h={200} title="You" sub="owner · superintendent">
            <g transform="translate(1275 165)" fill="none" stroke={TX} strokeWidth={2}>
              <circle cx={0} cy={0} r={18} /><path d="M-32 52 c0 -26 64 -26 64 0" />
            </g>
          </Node>
          <Node id="web" on={on} x={990} y={400} w={370} h={240} title="DRUMS web dashboard" sub="fleet overview · engine pages · history graphs">
            <Img id="ovDash" href="photos/dashboard.jpg" x={1004} y={414} w={342} h={156} r={8} />
          </Node>

          {/* links */}
          <Link id="l-src" on={on} d="M300 230 H372" label={eda ? 'RS-422' : 'Modbus TCP'} lx={338} ly={205} color={eda ? YE : CY} />
          {!eda && <Link id="l-src" on={on} d="M175 430 V358" label="RS-422" lx={250} ly={392} color={YE} />}
          {eda && <Link id="l-ams" on={on} d="M300 525 H340 V380 H372" label="Modbus TCP" lx={340} ly={455} color={CY} />}
          <Link id="l-power" on={on} d="M505 560 V438" label="24 VDC" lx={560} ly={495} color={RD} />
          <Link id="l-net" on={on} d="M630 250 H702" label="Ethernet" lx={668} ly={225} />
          <Link id="l-cloud" on={on} d="M890 250 C935 250 945 210 982 210" label="encrypted files" sub="over the internet" lx={935} ly={300} color={AM} />
          <Link id="l-web" on={on} d="M1075 310 V392" label="" lx={0} ly={0} color={AM} />
          <Link id="l-user" on={on} d="M1275 400 V318" label="" lx={0} ly={0} color={AM} />

          {/* line colour legend */}
          <g transform="translate(680 590)" fontSize={12.5}>
            {[[RD, '24 VDC power'], [YE, 'RS-422 (Modbus RTU)'], [CY, 'Modbus TCP / Ethernet'], [AM, 'Data to shore']].map(([c, t], i) => (
              <g key={t} transform={`translate(0 ${i * 24})`}>
                <path d="M0 -4 H30" stroke={c} strokeWidth={3} strokeDasharray="6 5" /><text x={40} y={0} fill={TX}>{t}</text>
              </g>
            ))}
          </g>
          {/* key messages */}
          <g transform="translate(680 470)" fontSize={13.5}>
            {['Reads only, never controls', 'Keeps recording if offline', 'Encrypted before leaving ship'].map((t, i) => (
              <g key={i} transform={`translate(0 ${i * 30})`}>
                <circle cx={8} cy={-5} r={5} fill={CY} /><text x={20} y={0} fill={TX}>{t}</text>
              </g>
            ))}
          </g>
        </svg>
      </div>
    </section>
  )
}
