// Cable schedules per model (from drawings DRUMS2025-001 / -002), used by the On board scene and the cable tables.
// The 2D drawing view was removed from the UI on 2026-11-28 at the user's request.

export const CORE = { Green: '#2f9e4f', Yellow: '#e6be12', White: '#ffffff', Brown: '#8a5a2b', '—': '#6b7280' }

export const rsCores = (eng) => [
  { a: `ECU ${eng} 11 TX+`, b: 'TB 35 → DAG RX+', colour: 'White' },
  { a: `ECU ${eng} 12 TX−`, b: 'TB 36 → DAG RX−', colour: 'Brown' },
  { a: `ECU ${eng} 13 RX+`, b: 'TB 34 → DAG TX+', colour: 'Yellow' },
  { a: `ECU ${eng} 14 RX−`, b: 'TB 33 → DAG TX−', colour: 'Green' },
  { a: `ECU ${eng} 15 SG`, b: 'TB 37 → DAG SG', colour: '—' },
]
export const offs = (base, cores) => cores.map((c, i) => ({ ...c, b: c.b.replace(/TB (\d+)/, (_, n) => `TB ${base + (+n - 33)}`) }))

export const drawingSheets = {
  EDA: [
    {
      id: 'interconnect', no: 'D-01', title: 'Interconnection diagram',
      lead: 'How DRUMS-EDA connects to the ship: three generator engines (DG#1–3) over RS-422 (Modbus RTU), a primary and a backup 24 VDC supply, the AMS and the network server rack for internet. Redrawn from drawing DRUMS2025-001-880AO.',
      cables: [
        { id: 'ENG1', type: 'TTYC-4C', from: 'ECU 1 (DG#1), terminals 11–15', to: 'DRUMS TB 33–37 (DAG1)', use: 'RS-422 Modbus RTU, DAG1 slave ID 16, 192.168.100.11', cores: offs(33, rsCores('1')) },
        { id: 'ENG2', type: 'TTYC-4C', from: 'ECU 2 (DG#2), terminals 11–15', to: 'DRUMS TB 38–42 (DAG2)', use: 'RS-422 Modbus RTU, DAG2 slave ID 16, 192.168.100.12', cores: offs(38, rsCores('2')) },
        { id: 'ENG3', type: 'TTYC-4C', from: 'ECU 3 (DG#3), terminals 11–15', to: 'DRUMS TB 43–47 (DAG3)', use: 'RS-422 Modbus RTU, DAG3 slave ID 16, 192.168.100.13', cores: offs(43, rsCores('3')) },
        { id: 'PRI', type: '(FA-)TPYC-4, 4 mm²', from: 'Vessel primary supply 24 VDC / 6 A', to: 'DRUMS X12/X13 P01 (+), N01 (−)', use: 'Primary supply (No.1)', cores: [{ a: 'Primary +', b: 'P01 → TB 1', colour: '+' }, { a: 'Primary −', b: 'N01 → TB 2', colour: '−' }] },
        { id: 'BAK', type: '(FA-)TPYC-4, 4 mm²', from: 'Vessel backup supply 24 VDC / 6 A', to: 'DRUMS X12/X13 P02 (+), N02 (−)', use: 'Backup supply (No.2)', cores: [{ a: 'Backup +', b: 'P02 → TB 3', colour: '+' }, { a: 'Backup −', b: 'N02 → TB 4', colour: '−' }] },
        { id: 'AMS', type: 'CAT5/6', from: 'DRUMS LR2 (RJ45)', to: 'AMS (vessel)', use: 'Modbus TCP, engine data from DRUMS to the AMS' },
        { id: 'NET', type: 'CAT5/6', from: 'Computer network server rack', to: 'DRUMS LR1 (RJ45)', use: 'Internet to the DRUMS server' },
      ],
      notes: [
        'RS-422 cores are crossed: the ECU TX pair lands on the DAG RX pair, and RX on TX.',
        'Cable screens are earthed at the DRUMS end only (dashed line to the cabinet earth).',
        'Option 2 (remarks on the drawing): DRUMS connects to the computer network server rack for internet; the AMS connects directly to the DRUMS panel in the 192.168.100.1/24 scheme.',
      ],
      flags: [
        'Core colours come from the panel wiring table. Please confirm they match the TTYC-4C cores used on board.',
        'SG: TTYC-4C has 4 cores, all used for TX±/RX±. Is SG carried on the cable screen/drain or a separate conductor?',
        'Cable numbers are not on the drawing, so the sheet uses ENG1/ENG2/ENG3/PRI/BAK/AMS/NET. Send the shipyard cable numbers if they exist.',
        'Engine pictures are illustrations of a generator set, not the actual engines on DB66-02.',
      ],
      photos: [{ src: 'photos/eda-in-ecr.jpg', cap: 'DRUMS-EDA installed in the ECR' }, { src: 'photos/eda-photo-2.jpg', cap: 'Cable entry at the cabinet bottom' }],
    },
  ],
  EAD: [
    {
      id: 'interconnect', no: 'D-01', title: 'Interconnection diagram',
      lead: 'How DRUMS-EAD connects inside the ECR console: DRUMS reads the AMS over Modbus TCP on CPU eth0 and sends the data out through the vessel internet. A primary and a backup 24 VDC supply. Redrawn from drawing DRUMS2025-002-883RM.',
      cables: [
        { id: 'AMS', type: 'CAT6 F/UTP', from: 'AMS RJ45 (192.168.100.101 / .103 / .105 / .106 / .107)', to: 'DRUMS CPU eth0', use: 'Modbus TCP. CPU eth0 is set to an IP in the AMS subnet.' },
        { id: 'NET', type: 'CAT6 F/UTP', from: 'Computer network server rack (vessel internet)', to: 'DRUMS ethernet switch port 4', use: 'Internet uplink, DHCP' },
        { id: 'ETH1', type: 'CAT6 F/UTP (inside DRUMS)', from: 'DRUMS CPU eth1', to: 'Ethernet switch port 5', use: 'CPU gets its internet address by DHCP' },
        { id: 'PRI', type: '(FA-)TPYC-4, 4 mm²', from: 'Vessel primary supply 24 VDC / 6 A', to: 'DRUMS terminals + / −', use: 'Primary supply (No.1)', cores: [{ a: 'Primary +', b: 'Terminal +', colour: '+' }, { a: 'UPS −', b: 'Terminal −', colour: '−' }] },
        { id: 'BAK', type: '(FA-)TPYC-4, 4 mm²', from: 'Vessel backup supply 24 VDC / 6 A', to: 'DRUMS spare terminals 3 (+) / 4 (−)', use: 'Backup supply (No.2)', cores: [{ a: 'Backup +', b: 'Terminal 3', colour: '+' }, { a: 'Backup −', b: 'Terminal 4', colour: '−' }] },
      ],
      notes: [
        'Switch ports marked * (1, 2, 3) are spare.',
      ],
      flags: [
      ],
      photos: [{ src: 'photos/ead-in-console.jpg', cap: 'DRUMS-EAD under the engine control & alarm console (ECR)' }, { src: 'photos/ead-h429-installed.jpg', cap: 'DRUMS-EAD plate as installed, H-429' }],
    },
  ],
}
