// DRUMS-EAD — reference build: PT. BANDAR ABADI, Passenger/Ro-Ro ship, Hull H-429
// Source: drawing DRUMS2025-002-883RM (final drawing) + panel photos.
// Units: millimetres. Back plate 313 × 313, origin = centre of the plate.

const components = [
  { id: 'SW1', name: '2-pole isolating switch', model: 'A9S60220', maker: 'Schneider Electric (Acti9 iSW)', spec: 'DPST, 20 A', group: 'power', pos: [-100, 30], size: [36, 85, 72], color: '#e9ebe8', step: 'devices', desc: 'Isolates the UPS 24 VDC supply.' },
  { id: 'ECB1', name: 'Electronic circuit breaker', model: 'EM12-T01-001 / REX12-TA2-107', maker: 'E-T-A', spec: 'DC 24 V', group: 'power', pos: [-68, 30], size: [25, 90, 75], color: '#26282c', step: 'devices', desc: 'Protects the supply. Output (21/22) feeds the power supply (P102).' },
  { id: 'PS', name: 'DC/DC power supply', model: 'DDR-120B-24', maker: 'Mean Well', spec: 'DC 16.8–33.6 V → 24 V (5 A)', group: 'power', pos: [-34, 30], size: [40, 125, 100], color: '#2c2f33', step: 'devices', desc: 'Regulated 24 V. One output pair goes through F1 and the line filter to the CPU and switch V1; a second pair feeds switch V2 (P104/N104).' },
  { id: 'CPU', name: 'DRUMS CPU', model: 'DRUMS-RS48502-LS', maker: 'Daikai (in-house board)', spec: 'DC 24 V', group: 'data', pos: [12, 30], size: [46, 128, 65], color: '#efeee9', step: 'devices', desc: 'Modbus TCP master. eth0 sits on the AMS network (uses an AMS-side IP); eth1 gets an address by DHCP from the vessel internet.' },
  { id: 'ES', name: 'Ethernet switch', model: 'EKI-2525', maker: 'Advantech', spec: '5 ports, DC 12–48 V redundant inputs', group: 'data', pos: [53, 30], size: [32, 120, 80], color: '#2b3442', step: 'devices', desc: 'Port 5 = CPU eth1, port 4 = vessel internet, ports 1–3 spare.' },
  { id: 'F1', name: 'Fuse', model: '0217005.MXP', maker: 'Littelfuse', spec: '5 A (5×20 mm)', group: 'power', pos: [88, 50], size: [16, 30, 55], color: '#d9d4c3', step: 'devices', desc: 'On the PS output to the line filter (P103 → P105).' , flag: 'Fuse position is not shown on the back-plate layout; placed here for the model.' },
  { id: 'RF', name: 'Line filter', model: 'WE-CLFS 810911006', maker: 'Würth Elektronik', spec: 'DC 250 V / VAC 6 A, chassis', group: 'power', pos: [-57, -108], size: [30, 55, 42], color: '#c9ccd0', step: 'devices', desc: 'Filters 24 V for CPU and switch V1.' },
  { id: 'TB', name: 'Terminal block', model: 'CDU 2.5N × 8', maker: 'Weidmüller', spec: '+, −, 1–6', group: 'terminal', pos: [63, -108], size: [45, 45, 40], color: '#d8cfb8', step: 'terminal', kind: 'tb', count: 8, labels: ['+', '−', '1', '2', '3', '4', '5', '6'], desc: '+ / − take the ship UPS supply (shipyard scope). 1–2 bridged for the 0 V return. 3–6 spare.' },
]

const T = (n, label, inside, outside, bridge) => ({ n, label, inside, outside, bridge })
const terminals = [
  T(1, '+', [{ w: 'P01', to: 'SW1', t: '+' }], [{ ext: 'Primary supply 24 VDC (+) — shipyard scope', cable: '(FA-)TPYC-4 4 mm²' }]),
  T(2, '−', [{ w: 'N01', to: 'SW1', t: '−' }], [{ ext: 'Primary supply 24 VDC (−) — shipyard scope', cable: '(FA-)TPYC-4 4 mm²' }]),
  T(3, '1', [{ w: 'N101', to: 'SW1', t: '− out' }], [{ w: 'N102', to: 'ECB1', t: '0V', flag: 'Terminal sheet says “TO SW1 (−)”; the wiring sheet shows N102 going to ECB1 0 V. Confirm.' }], 'A'),
  T(4, '2', [], [{ w: 'N103', to: 'PS', t: 'IN−' }], 'A'),
  T(5, '3', [], [{ ext: 'Backup supply 24 VDC (+) — shipyard scope', cable: '(FA-)TPYC-4 4 mm²' }]), T(6, '4', [], [{ ext: 'Backup supply 24 VDC (−) — shipyard scope', cable: '(FA-)TPYC-4 4 mm²' }]), T(7, '5', [], []), T(8, '6', [], []),
]

const directWires = [
  { w: 'P101', a: 'SW1', b: 'ECB1', note: 'SW1 (+) → ECB1 LINE+1' },
  { w: 'P102', a: 'ECB1', b: 'PS', note: 'ECB1 output → PS IN+' },
  { w: 'P103', a: 'PS', b: 'F1', note: 'PS OUT+ → F1' },
  { w: 'P105', a: 'F1', b: 'RF', note: 'F1 → line filter +' },
  { w: 'N105', a: 'PS', b: 'RF', note: 'PS OUT− → line filter −' },
  { w: 'P107', a: 'RF', b: 'CPU', note: 'Filter → CPU 24 V' },
  { w: 'N107', a: 'RF', b: 'CPU', note: 'Filter → CPU 0 V' },
  { w: 'P106', a: 'RF', b: 'ES', note: 'Filter → switch V1+' },
  { w: 'N106', a: 'RF', b: 'ES', note: 'Filter → switch V1−' },
  { w: 'P104', a: 'PS', b: 'ES', note: 'PS OUT+ → switch V2+' },
  { w: 'N104', a: 'PS', b: 'ES', note: 'PS OUT− → switch V2−' },
]

const ethernet = [
  { port: 'CPU eth0', dev: 'AMS', devPort: 'AMS LAN', ip: 'AMS-side IP (set on site)', cable: 'CAT6 F/UTP, direct' },
  { port: 'ES 5', dev: 'CPU', devPort: 'eth1', ip: 'DHCP', cable: 'CAT6 F/UTP' },
  { port: 'ES 4', dev: 'Vessel internet', devPort: 'from ship network', ip: 'DHCP server', cable: 'CAT6 F/UTP' },
  { port: 'ES 1–3', dev: '—', devPort: 'spare', ip: '', cable: '' },
]

export default {
  id: 'EAD',
  title: 'DRUMS-EAD',
  reference: 'H-429 (PT. Bandar Abadi, Passenger/Ro-Ro ship)',
  drawing: 'DRUMS2025-002-883RM',
  summary: 'Back plate built into the ECR console. Reads the vessel AMS over Modbus TCP and sends data out through the vessel internet. Primary and backup 24 VDC supplies.',
  facts: [
    ['Back plate', '313 × 313 mm, R12.5 corners, 4 × Ø8 holes (22 mm from edges)'],
    ['Location', 'Inside the ECR console'],
    ['Power', 'Primary supply 24 VDC/6 A + backup supply 24 VDC/6 A, (FA-)TPYC-4 4 mm²'],
    ['Data in', 'Modbus TCP from AMS (CAT6 F/UTP to CPU eth0)'],
    ['AMS IPs', '192.168.100.101 / .103 / .105 / .106 / .107'],
    ['Out', 'Vessel internet → switch port 4, CPU eth1 by DHCP'],
  ],
  amsIps: ['192.168.100.101', '192.168.100.103', '192.168.100.105', '192.168.100.106', '192.168.100.107'],
  enclosure: { kind: 'plate', w: 313, h: 313, d: 0, color: '#b9bec4', plate: [313, 313] },
  ducts: [
    { x: -10, y: 112, w: 250, h: 25 }, { x: -10, y: -55, w: 250, h: 22 },
    { x: 125, y: 28, w: 25, h: 190 }, { x: -145, y: 28, w: 22, h: 190 }, { x: 0, y: -108, w: 22, h: 70 },
  ],
  rails: [{ x: -15, y: 30, len: 240, dir: 'h' }, { x: 63, y: -108, len: 70, dir: 'v' }],
  components, terminals, directWires, ethernet,
  photos: {
    interior: 'photos/ead-drum-ead-panel.jpg', p1: 'photos/ead-1.jpg', p2: 'photos/ead-2.jpg', tb: 'photos/ead-3.jpg',
  },
}
