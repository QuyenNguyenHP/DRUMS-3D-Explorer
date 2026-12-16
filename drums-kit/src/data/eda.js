// DRUMS-EDA — reference build: DONGBAC DB66-02
// Source: drawing DRUMS2025-001-880AO (first drawing 07-10-2024) + panel photos.
// Units: millimetres. Plate coordinates: x right, y up, origin = centre of mounting plate.
// Positions are approximate (taken from the layout sheet and photos), not a fabrication drawing.

const C = {
  switch: '#e9ebe8', ecb: '#26282c', relay: '#3a3f46', advantech: '#2b3442', cpu: '#efeee9',
  usb: '#2f4c87', psu: '#2c2f33', rd: '#2557c8', filter: '#c9ccd0', fuse: '#d9d4c3', tb: '#d8cfb8',
}

const components = [
  // ---- top row, left to right (DIN rail) ----
  { id: 'SW1', name: '2-pole isolating switch', model: 'A9S60220', maker: 'Schneider Electric (Acti9 iSW)', spec: 'DPST, 20 A', group: 'power', pos: [-147, 125], size: [36, 85, 72], color: C.switch, step: 'power', desc: 'Isolates supply No.1 (UPS 24 VDC). Opens + and − together.' },
  { id: 'SW2', name: '2-pole isolating switch', model: 'A9S60220', maker: 'Schneider Electric (Acti9 iSW)', spec: 'DPST, 20 A', group: 'power', pos: [-111, 125], size: [36, 85, 72], color: C.switch, step: 'power', desc: 'Isolates supply No.2 (battery 24 VDC).' },
  { id: 'ECB1', name: 'Electronic circuit breaker', model: 'EM12-T01-001 / REX12-TA2-107', maker: 'E-T-A', spec: 'DC 24 V (4 A module)', group: 'power', pos: [-79, 125], size: [25, 90, 75], color: C.ecb, step: 'power', desc: 'Protects branch No.1. Output 21/22 feeds the power supply (P101) and line filter RF1 (P102).' },
  { id: 'ECB2', name: 'Electronic circuit breaker', model: 'EM12-T01-001 / REX12-TA2-107', maker: 'E-T-A', spec: 'DC 24 V (4 A module)', group: 'power', pos: [-53, 125], size: [25, 90, 75], color: C.ecb, step: 'power', desc: 'Protects branch No.2. Output feeds redundancy module input 2 (P201) and line filter RF2 (P202).' },
  { id: 'R1', name: 'Relay module', model: 'RIF-0-RPT-24DC/21', maker: 'Phoenix Contact', spec: 'Non-latching, SPDT, DC 24 V, 6 A', group: 'signal', pos: [-35, 125], size: [7, 80, 70], color: C.relay, step: 'devices', desc: 'Coil driven by DC_OK1 of the redundancy module. Switches lamp PL2 between its two colours.' },
  { id: 'R2', name: 'Relay module', model: 'RIF-0-RPT-24DC/21', maker: 'Phoenix Contact', spec: 'Non-latching, SPDT, DC 24 V, 6 A', group: 'signal', pos: [-27, 125], size: [7, 80, 70], color: C.relay, step: 'devices', desc: 'Coil driven by DC_OK2. Switches lamp PL3.' },
  { id: 'DAG3', name: 'Data acquisition gateway No.3', model: 'EKI-1222', maker: 'Advantech', spec: 'Modbus RTU ↔ TCP, DC 12–48 V redundant inputs, 120 Ω termination (DB9 switch RX)', group: 'data', pos: [-4, 135], size: [28, 150, 95], color: C.advantech, step: 'devices', ip: '192.168.100.13', flag: 'Drawing says EKI-1222; the panel photo shows EKI-1221. Confirm the model.', desc: 'Reads engine No.3 DECSS over RS-422 (Modbus RTU) and serves it on Ethernet as Modbus TCP. Slave ID 16.' },
  { id: 'DAG2', name: 'Data acquisition gateway No.2', model: 'EKI-1222', maker: 'Advantech', spec: 'Modbus RTU ↔ TCP, DC 12–48 V redundant inputs', group: 'data', pos: [27, 135], size: [28, 150, 95], color: C.advantech, step: 'devices', ip: '192.168.100.12', flag: 'Drawing says EKI-1222; the panel photo shows EKI-1221. Confirm the model.', desc: 'Engine No.2 DECSS link. Slave ID 16.' },
  { id: 'DAG1', name: 'Data acquisition gateway No.1', model: 'EKI-1222', maker: 'Advantech', spec: 'Modbus RTU ↔ TCP, DC 12–48 V redundant inputs', group: 'data', pos: [58, 135], size: [28, 150, 95], color: C.advantech, step: 'devices', ip: '192.168.100.11', flag: 'Drawing says EKI-1222; the panel photo shows EKI-1221. Confirm the model.', desc: 'Engine No.1 DECSS link. Slave ID 16.' },
  { id: 'ES', name: 'Ethernet switch', model: 'EKI-2528', maker: 'Advantech', spec: '8 ports, DC 12–48 V redundant inputs', group: 'data', pos: [93, 135], size: [36, 145, 90], color: C.advantech, step: 'devices', desc: 'Joins CPU, DAG1–3, HMI and the AMS port. Ports 7 and 8 are kept free for programming.' },
  { id: 'CPU', name: 'DRUMS CPU', model: 'DRUMS-RS48502-LS', maker: 'Daikai (in-house board)', spec: 'DC 24 V', group: 'data', pos: [133, 140], size: [40, 120, 65], color: C.cpu, step: 'devices', ip: '192.168.100.10', desc: 'Modbus master. Polls the DAGs, sends the engine data to the AMS (LR2), logs CSV, zips and encrypts the data, then sends it to the server. eth0 = panel LAN, eth1 = internet (LR1).' },
  { id: 'USB', name: 'USB hub', model: 'U223-004-IND', maker: 'Tripp Lite (industrial)', spec: 'DC 9–36 V', group: 'data', pos: [160, 140], size: [12, 130, 60], color: C.usb, step: 'devices', desc: 'Industrial USB hub for the CPU (storage / service access).' },

  // ---- lower-left zone ----
  { id: 'PS', name: 'DC/DC power supply', model: 'DDR-120B-24', maker: 'Mean Well', spec: 'DC 16.8–33.6 V → 24 V (5 A)', group: 'power', pos: [-95, -45], size: [125, 40, 100], color: C.psu, step: 'power', desc: 'Regulates branch No.1 to a clean 24 V and feeds input 1 of the redundancy module (PR01/NR01).' },
  { id: 'RD', name: 'Redundancy module', model: 'DRM40', maker: 'TDK-Lambda', spec: 'DC 10–30 V, 2 inputs, DC_OK contacts', group: 'power', pos: [-95, -95], size: [125, 46, 100], color: C.rd, step: 'power', desc: 'Combines the two supplies (IN1 from PS, IN2 from ECB2). Output P104/N104 powers lamps, relays and RF3. DC_OK1/DC_OK2 report each input.' },
  { id: 'F1', name: 'Fuse No.1', model: '0217005.MXP', maker: 'Littelfuse', spec: '5 A, 250 V (5×20 mm)', group: 'power', pos: [-12, -42], size: [30, 16, 55], color: C.fuse, step: 'power', desc: 'Between SW1 and ECB1 (P1D → P100).' },
  { id: 'F2', name: 'Fuse No.2', model: '0217005.MXP', maker: 'Littelfuse', spec: '5 A, 250 V (5×20 mm)', group: 'power', pos: [-12, -64], size: [30, 16, 55], color: C.fuse, step: 'power', desc: 'Between SW2 and ECB2 (P2D → P200).' },
  { id: 'RF1', name: 'Line filter No.1', model: 'WE-CLFS 810911006', maker: 'Würth Elektronik', spec: 'DC 250 V / VAC 6 A, chassis', group: 'power', pos: [-140, -185], size: [48, 82, 42], color: C.filter, step: 'power', desc: 'Filters branch No.1 for the V1 inputs of DAG1–3 and the switch.' },
  { id: 'RF2', name: 'Line filter No.2', model: 'WE-CLFS 810911006', maker: 'Würth Elektronik', spec: 'DC 250 V / VAC 6 A, chassis', group: 'power', pos: [-78, -205], size: [48, 82, 42], color: C.filter, step: 'power', desc: 'Filters branch No.2 for the V2 inputs of DAG1–3 and the switch.' },
  { id: 'RF3', name: 'Line filter No.3', model: 'WE-CLFS 810911006', maker: 'Würth Elektronik', spec: 'DC 250 V / VAC 6 A, chassis', group: 'power', pos: [-16, -175], size: [48, 82, 42], color: C.filter, step: 'power', desc: 'Filters the redundant 24 V for CPU, HMI and USB hub.' },

  // ---- terminal block (drawn separately, 47 terminals) ----
  { id: 'TB', name: 'Terminal block', model: 'Feed-through terminals 1–47 + PE', maker: 'Weidmüller (per photo)', spec: '47 ways', group: 'terminal', pos: [120, -135], size: [45, 245, 42], color: C.tb, step: 'terminal', kind: 'tb', count: 47, desc: '1–4 ship power, 5–32 internal distribution (bridged groups), 33–47 RS-422 to the three engines.' },

  // ---- door (front face, door coordinates) ----
  { id: 'PL1', name: 'Pilot lamp — SYSTEM RUNNING', model: 'TBC', spec: 'White, 24 V', group: 'door', door: true, pos: [0, 193], size: [30, 30, 25], color: '#f4f4f0', step: 'enclosure', kind: 'lamp', lamp: 'white', flag: 'Lamp model not on the drawing.', desc: 'On whenever the redundancy module has an output (P105/N105).' },
  { id: 'PL2', name: 'Pilot lamp — NO.1 DC 24 V', model: 'TBC', spec: 'Green / red', group: 'door', door: true, pos: [-69, 135], size: [30, 30, 25], color: '#2f9e44', step: 'enclosure', kind: 'lamp', lamp: 'dual', flag: 'Lamp model not on the drawing.', desc: 'Shows the state of supply No.1 through relay R1.' },
  { id: 'PL3', name: 'Pilot lamp — NO.2 DC 24 V', model: 'TBC', spec: 'Green / red', group: 'door', door: true, pos: [69, 135], size: [30, 30, 25], color: '#2f9e44', step: 'enclosure', kind: 'lamp', lamp: 'dual', flag: 'Lamp model not on the drawing.', desc: 'Shows the state of supply No.2 through relay R2.' },
  { id: 'HMI', name: 'HMI touch panel', model: 'TBC', spec: 'DC 24 V, cut-out 189.6 × 144.9 mm', group: 'door', door: true, pos: [0, -12], size: [200, 150, 40], color: '#16181c', step: 'enclosure', kind: 'hmi', ip: '192.168.100.14', flag: 'HMI model not on the drawing.', desc: 'Local display of engine data and system messages. Powered from RF3 (P108/N108).' },

  // ---- bottom cover ----
  { id: 'LR1', name: 'RJ45 receptacle — INTERNET', model: 'TBC', spec: 'RJ45 with cover', group: 'bottom', bottom: true, pos: [127, 150], size: [24, 24, 30], color: '#222', step: 'enclosure', kind: 'rj45', flag: 'Receptacle model not on the drawing.', desc: 'Internet connection to CPU eth1.' },
  { id: 'LR2', name: 'RJ45 receptacle — AMS', model: 'TBC', spec: 'RJ45 with cover', group: 'bottom', bottom: true, pos: [127, 85], size: [24, 24, 30], color: '#222', step: 'enclosure', kind: 'rj45', flag: 'Receptacle model not on the drawing.', desc: 'Modbus TCP link to the vessel AMS, wired to switch port 6.' },
  { id: 'GL', name: 'Cable entry plate', model: 'TBC (320 × 120 cut-out)', spec: 'Cable size 3.5–16.5 mm', group: 'bottom', bottom: true, pos: [-40, 125], size: [250, 90, 12], color: '#3d7fd6', step: 'enclosure', kind: 'gland', flag: 'Entry system model not on the drawing.', desc: 'Modular cable entry for power and RS-422 cables.' },
  { id: 'LS', name: 'Door limit switch', model: 'TBC', spec: 'Normally closed', group: 'signal', frame: true, pos: [-170, 262], size: [20, 20, 30], color: '#555', step: 'enclosure', flag: 'Model not on the drawing.', desc: 'Wired to CPU input SW1/GND (LS100/LS101) so the CPU can see the door state.' },
]

// Terminal block: what lands on each terminal. `in` = panel side, `out` = other side.
// bridge = jumper group letter (terminals sharing a letter are linked).
const T = (n, inside, outside, bridge) => ({ n, inside, outside, bridge })
const terminals = [
  T(1, [{ w: 'P01', to: 'SW1', t: '+' }], [{ ext: 'Primary supply 24 VDC (+)', cable: '(FA-)TPYC-4 4 mm²' }]),
  T(2, [{ w: 'N01', to: 'SW1', t: '−' }], [{ ext: 'Primary supply 24 VDC (−)', cable: '(FA-)TPYC-4 4 mm²' }]),
  T(3, [{ w: 'P02', to: 'SW2', t: '+' }], [{ ext: 'Backup supply 24 VDC (+)', cable: '(FA-)TPYC-4 4 mm²' }]),
  T(4, [{ w: 'N02', to: 'SW2', t: '−' }], [{ ext: 'Backup supply 24 VDC (−)', cable: '(FA-)TPYC-4 4 mm²' }]),
  T(5, [{ w: 'N1D', to: 'SW1', t: '−' }], [{ w: 'N100', to: 'ECB1', t: '0V' }], 'A'),
  T(6, [{ w: 'N102', to: 'RF1', t: 'LINE−' }], [{ w: 'N101', to: 'PS', t: 'IN−' }], 'A'),
  T(7, [{ w: 'N2D', to: 'SW2', t: '−' }], [{ w: 'N201', to: 'RD', t: 'IN2−' }], 'B'),
  T(8, [{ w: 'N202', to: 'RF2', t: 'LINE−' }], [{ w: 'N200', to: 'ECB2', t: '0V' }], 'B'),
  T(9, [{ w: 'P103', to: 'RF1', t: 'LOAD+' }], [{ w: 'P110', to: 'ES', t: 'V1+' }], 'C'),
  T(10, [{ w: 'P111', to: 'DAG1', t: 'V1+' }], [{ w: 'P113', to: 'DAG3', t: 'V1+' }], 'C'),
  T(11, [{ w: 'P112', to: 'DAG2', t: 'V1+' }], [], 'C'),
  T(12, [{ w: 'N103', to: 'RF1', t: 'LOAD−' }], [{ w: 'N110', to: 'ES', t: 'V1−' }], 'D'),
  T(13, [{ w: 'N111', to: 'DAG1', t: 'V1−' }], [{ w: 'N113', to: 'DAG3', t: 'V1−' }], 'D'),
  T(14, [{ w: 'N112', to: 'DAG2', t: 'V1−' }], [], 'D'),
  T(15, [{ w: 'N203', to: 'RF2', t: 'LOAD−' }], [{ w: 'N204', to: 'ES', t: 'V2−' }], 'E'),
  T(16, [{ w: 'N205', to: 'DAG1', t: 'V2−' }], [{ w: 'N207', to: 'DAG3', t: 'V2−' }], 'E'),
  T(17, [{ w: 'N206', to: 'DAG2', t: 'V2−' }], [], 'E'),
  T(18, [{ w: 'P203', to: 'RF2', t: 'LOAD+' }], [{ w: 'P204', to: 'ES', t: 'V2+' }], 'F'),
  T(19, [{ w: 'P205', to: 'DAG1', t: 'V2+' }], [{ w: 'P207', to: 'DAG3', t: 'V2+' }], 'F'),
  T(20, [{ w: 'P206', to: 'DAG2', t: 'V2+' }], [], 'F'),
  T(21, [{ w: 'P104', to: 'RD', t: 'OUT+' }], [{ w: 'R14', to: 'R1', t: '11' }], 'G'),
  T(22, [{ w: 'R11', to: 'R1', t: 'A1' }], [{ w: 'R24', to: 'R2', t: '11' }], 'G'),
  T(23, [{ w: 'R21', to: 'R2', t: 'A1' }], [{ w: 'P105', to: 'PL1', t: 'X1' }], 'G'),
  T(24, [{ w: 'P106', to: 'RF3', t: 'LINE+' }], [], 'G'),
  T(25, [{ w: 'N104', to: 'RD', t: 'OUT−' }], [{ w: 'R17', to: 'PL2', t: 'C' }], 'H'),
  T(26, [{ w: 'R13', to: 'RD', t: 'DC_OK1' }], [{ w: 'R27', to: 'PL3', t: 'C' }], 'H'),
  T(27, [{ w: 'R23', to: 'RD', t: 'DC_OK2' }], [{ w: 'N105', to: 'PL1', t: 'X2' }], 'H'),
  T(28, [{ w: 'N106', to: 'RF3', t: 'LINE−' }], [], 'H'),
  T(29, [{ w: 'P107', to: 'RF3', t: 'LOAD+' }], [{ w: 'P108', to: 'HMI', t: '+' }], 'I'),
  T(30, [{ w: 'P109', to: 'CPU', t: '24V' }], [{ w: 'P114', to: 'USB', t: '+' }], 'I'),
  T(31, [{ w: 'N107', to: 'RF3', t: 'LOAD−' }], [{ w: 'N108', to: 'HMI', t: '−' }], 'J'),
  T(32, [{ w: 'N109', to: 'CPU', t: '0V' }], [{ w: 'N114', to: 'USB', t: '−' }], 'J'),
]
// RS-422: DAG serial port 1 → TB → engine control unit ECU (DECSS), TTYC-4C
const rs485 = [
  { dag: 'DAG1', eng: 'No.1', base: 33, jb: 'ECU 1 (DG#1)' },
  { dag: 'DAG2', eng: 'No.2', base: 38, jb: 'ECU 2 (DG#2)' },
  { dag: 'DAG3', eng: 'No.3', base: 43, jb: 'ECU 3 (DG#3)' },
]
const rsPins = [
  { off: 0, dagPin: 'TX−', colour: 'Green', jbPin: 'RX−', jbT: 14 },
  { off: 1, dagPin: 'TX+', colour: 'Yellow', jbPin: 'RX+', jbT: 13 },
  { off: 2, dagPin: 'RX+', colour: 'White', jbPin: 'TX+', jbT: 11 },
  { off: 3, dagPin: 'RX−', colour: 'Brown', jbPin: 'TX−', jbT: 12 },
  { off: 4, dagPin: 'SG', colour: '—', jbPin: 'SG', jbT: 15 },
]
rs485.forEach((r) => rsPins.forEach((p) => terminals.push(T(r.base + p.off,
  [{ w: `${r.dag} ${p.dagPin}`, to: r.dag, t: p.dagPin, colour: p.colour }],
  [{ ext: `ECU ${r.eng.replace('No.', '')} (DG#${r.eng.replace('No.', '')}) — ${p.jbPin} (ECU terminal ${p.jbT})`, cable: 'TTYC-4C' }]))))

// Wires that do not pass through the terminal block
const directWires = [
  { w: 'P1D', a: 'SW1', b: 'F1', note: 'SW1 (+) → F1' },
  { w: 'P100', a: 'F1', b: 'ECB1', note: 'F1 → ECB1 LINE+1' },
  { w: 'P2D', a: 'SW2', b: 'F2', note: 'SW2 (+) → F2' },
  { w: 'P200', a: 'F2', b: 'ECB2', note: 'F2 → ECB2 LINE+1' },
  { w: 'P101', a: 'ECB1', b: 'PS', note: 'ECB1 output → PS IN+' },
  { w: 'P102', a: 'ECB1', b: 'RF1', note: 'ECB1 output → RF1 LINE+' },
  { w: 'P201', a: 'ECB2', b: 'RD', note: 'ECB2 output → RD IN2+' },
  { w: 'P202', a: 'ECB2', b: 'RF2', note: 'ECB2 output → RF2 LINE+' },
  { w: 'PR01', a: 'PS', b: 'RD', note: 'PS OUT+ → RD IN1+' },
  { w: 'NR01', a: 'PS', b: 'RD', note: 'PS OUT− → RD IN1−' },
  { w: 'R12', a: 'R1', b: 'RD', note: 'R1 coil A2 → DC_OK1' },
  { w: 'R22', a: 'R2', b: 'RD', note: 'R2 coil A2 → DC_OK2' },
  { w: 'R15', a: 'R1', b: 'PL2', note: 'R1 NC (12) → PL2 X1' },
  { w: 'R16', a: 'R1', b: 'PL2', note: 'R1 NO (14) → PL2 X2' },
  { w: 'R25', a: 'R2', b: 'PL3', note: 'R2 NC (12) → PL3 X1' },
  { w: 'R26', a: 'R2', b: 'PL3', note: 'R2 NO (14) → PL3 X2' },
  { w: 'LS100', a: 'LS', b: 'CPU', note: 'Door switch → CPU SW1' },
  { w: 'LS101', a: 'LS', b: 'CPU', note: 'Door switch → CPU GND' },
]

const ethernet = [
  { port: 1, dev: 'CPU', devPort: 'eth0', ip: '192.168.100.10' },
  { port: 2, dev: 'DAG1', devPort: 'LAN1', ip: '192.168.100.11' },
  { port: 3, dev: 'DAG2', devPort: 'LAN1', ip: '192.168.100.12' },
  { port: 4, dev: 'DAG3', devPort: 'LAN1', ip: '192.168.100.13' },
  { port: 5, dev: 'HMI', devPort: 'LAN', ip: '192.168.100.14' },
  { port: 6, dev: 'LR2', devPort: 'RJ45 (AMS)', ip: 'AMS' },
  { port: 7, dev: '—', devPort: 'free: programming', ip: '' },
  { port: 8, dev: '—', devPort: 'free: programming', ip: '' },
]

export default {
  id: 'EDA',
  title: 'DRUMS-EDA',
  reference: 'DONGBAC DB66-02',
  drawing: 'DRUMS2025-001-880AO',
  summary: 'Wall cabinet in the engine control room. Reads three engines over RS-422 (Modbus RTU) through three gateways, with two 24 V supplies and supply lamps.',
  facts: [
    ['Enclosure', '400 × 600 × 250 mm, IP65, RAL 7035, about 20 kg'],
    ['Location', 'Engine control room (ECR), wall mounted'],
    ['Power', 'Primary supply 24 VDC/6 A + backup supply 24 VDC/6 A, redundant'],
    ['Data in', '3 × RS-422 Modbus RTU from engine DECSS (TTYC-4C)'],
    ['Network', '192.168.100.0/24 — CPU .10, DAG .11–.13, HMI .14'],
    ['Out', 'Internet via LR1; AMS via LR2'],
  ],
  enclosure: { kind: 'cabinet', w: 400, h: 600, d: 250, color: '#c4c6c2', plate: [380, 570] },
  ducts: [
    { x: 0, y: 272, w: 380, h: 25 }, { x: 0, y: 5, w: 380, h: 25 }, { x: 0, y: -272, w: 380, h: 25 },
    { x: -177, y: 0, w: 25, h: 570 }, { x: 177, y: 0, w: 25, h: 570 }, { x: 50, y: -135, w: 25, h: 255 },
  ],
  rails: [{ x: -5, y: 125, len: 330, dir: 'h' }, { x: -95, y: -70, len: 150, dir: 'h' }, { x: 120, y: -135, len: 260, dir: 'v' }],
  components, terminals, directWires, ethernet, rs485, rsPins,
  clearance: { front: 600, bottom: 1300 },
  photos: {
    interior: 'photos/eda-photo-1.jpg', devices: 'photos/eda-photo-10.jpg', power: 'photos/eda-photo-9.jpg',
    tb: 'photos/eda-photo-7.jpg', front: 'photos/eda-photo-5.jpg', lamps: 'photos/eda-photo-6.jpg',
    doorInside: 'photos/eda-photo-3.jpg', bottomOut: 'photos/eda-photo-2.jpg', bottomOut2: 'photos/eda-photo-4.jpg',
    bottomIn: 'photos/eda-photo-8.jpg', hinge: 'photos/eda-photo-11.jpg',
  },
}
