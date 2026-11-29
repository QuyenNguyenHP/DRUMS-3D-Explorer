// Customer / installer story: Overview (end-to-end data path) and On board (3D engine room).
// `hi` lists the overview nodes/links to highlight; `focus` lists cable ids (same ids as data/drawings.js).

export const overview = {
  EDA: [
    {
      id: 'what', title: 'What DRUMS is', hi: 'all',
      body: [
        'DRUMS (Daikai Remote Ubiquitous Monitoring System) reads operating data from your generator engines, records it on board and sends it to shore, where you follow every engine in a web dashboard.',
        'DRUMS only reads data. It does not control, start or stop any engine.',
      ],
      table: 'facts',
    },
    {
      id: 'onboard', title: 'On board: engines to DRUMS', hi: ['src', 'l-src', 'drums', 'power', 'l-power'],
      body: [
        'Each engine control unit (ECU) gives its data over RS-422 (Modbus RTU). One TTYC-4C cable runs from each ECU to the DRUMS cabinet in the engine control room.',
        'The cabinet is powered from the vessel primary supply (24 VDC / 6 A) with a backup supply. Three lamps on the door show both supplies, and the touch panel shows live engine values on board.',
      ],
    },
    {
      id: 'transfer', title: 'Sending data to shore', hi: ['drums', 'l-net', 'net', 'l-cloud', 'server'],
      body: [
        'DRUMS stores the readings in files, compresses and encrypts them, and sends them through the vessel internet (network server rack) to the Daikai server.',
        'If the internet is down, DRUMS keeps recording on board.',
      ],
      flag: 'Recording and upload intervals are set per vessel. Tell me which values may be quoted to customers.',
    },
    {
      id: 'shore', title: 'Dashboard on shore', hi: ['server', 'l-web', 'web', 'l-user', 'user'],
      body: [
        'Owners, superintendents and Daikai service log in to the DRUMS web dashboard: fleet overview, an engine page with live values, and history graphs for every channel.',
      ],
    },
  ],
  EAD: [
    {
      id: 'what', title: 'What DRUMS is', hi: 'all',
      body: [
        'DRUMS reads machinery data from your Alarm Monitoring System (AMS), records it on board and sends it to shore, where you follow it in a web dashboard.',
        'DRUMS only reads from the AMS. It does not control any machinery.',
      ],
      table: 'facts',
    },
    {
      id: 'onboard', title: 'On board: AMS to DRUMS', hi: ['src', 'l-src', 'drums', 'power', 'l-power'],
      body: [
        'The engines (DG#1–3) report to the AMS over RS-422 (Modbus RTU) through the existing vessel cabling from each ECU.',
        'DRUMS sits on a compact plate inside the engine control room console, next to the AMS. It reads the AMS over Modbus TCP through one CAT6 cable.',
        'It runs from two vessel 24 VDC supplies: a primary supply and a backup supply.',
      ],
    },
    {
      id: 'transfer', title: 'Sending data to shore', hi: ['drums', 'l-net', 'net', 'l-cloud', 'server'],
      body: [
        'DRUMS stores the readings in files, compresses and encrypts them, and sends them through the vessel internet to the Daikai server.',
        'If the internet is down, DRUMS keeps recording on board.',
      ],
      flag: 'Recording and upload intervals are set per vessel. Tell me which values may be quoted to customers.',
    },
    {
      id: 'shore', title: 'Dashboard on shore', hi: ['server', 'l-web', 'web', 'l-user', 'user'],
      body: ['Owners, superintendents and Daikai service log in to the DRUMS web dashboard: fleet overview, engine pages with live values, and history graphs.'],
    },
  ],
}

export const storyPhotos = {
  ecr: 'photos/eda-in-ecr.jpg', front: 'photos/eda-photo-5.jpg', console: 'photos/ead-in-console.jpg', plate: 'photos/ead-h429-installed.jpg',
  dash: 'photos/dashboard.jpg', graph: 'photos/graph.jpg',
}

export const onboard = {
  // order (user, 2026-11-28): DRUMS unit → DRUMS in the ECR → RS-422 engines → 24 VDC power → Ethernet cable → AMS to DRUMS Modbus TCP
  EDA: [
    {
      id: 'cabinet', title: 'DRUMS-EDA', cam: 'cabinet', focus: 'all',
      body: [
        '400 × 600 × 250 mm wall cabinet, IP65. Keep 600 mm free in front and 1300 mm below for service.',
        'On the door: three supply lamps and the touch panel with live engine data. The cables enter through the cable entry plate at the bottom.',
        'Tick Open cabinet door (top right) to look inside: isolating switches, breakers, power supply and redundancy module on the left, the three data gateways (DAG1–3), ethernet switch and DRUMS CPU on the top rail, line filters and the terminal block below. Hover a part to see its name.',
      ],
      table: 'facts',
    },
    {
      id: 'room', title: 'DRUMS in the ECR', cam: 'room', focus: 'all',
      body: [
        'The DRUMS cabinet hangs on the wall of the engine control room (ECR). All its cables come from the engine room and the ECR, run on the cable tray and enter through the bottom of the cabinet.',
        'Click any cable to see its type and both ends.',
      ],
    },
    {
      id: 'engines', title: 'RS-422: engines to DRUMS', cam: 'engines', focus: ['ENG1', 'ENG2', 'ENG3'],
      body: [
        'One TTYC-4C cable from each engine control unit (ECU 1–3) (terminals 11–15) to the DRUMS cabinet (terminals 33–47).',
        'The TX and RX pairs are crossed between the two ends. The cable screen is earthed at the DRUMS end only.',
      ],
      table: 'cables',
    },
    {
      id: 'power', title: '24 VDC power', cam: 'ecr', focus: ['PRI', 'BAK'],
      body: ['Two 24 VDC supplies, up to 6 A each: the primary supply and the backup supply. Each one uses a (FA-)TPYC-4 4 mm² cable. Either supply alone keeps DRUMS running.'],
      table: 'cables',
    },
    {
      id: 'internet', title: 'Ethernet cable', cam: 'ecr', focus: ['NET'],
      body: ['A CAT5/6 cable from the computer network server rack, on the cable tray and down the ECR wall, to LR1 gives DRUMS its internet connection.'],
      table: 'cables',
    },
    {
      id: 'ams', title: 'AMS to DRUMS: Modbus TCP', cam: 'ecr', focus: ['AMS'],
      body: ['The AMS console connects to LR2 over Modbus TCP with a CAT5/6 cable. It runs under the ECR floor and up the wall into the cabinet.'],
      table: 'cables',
    },
  ],
  EAD: [
    {
      id: 'plate', title: 'DRUMS-EAD', cam: 'plate', focus: 'all',
      body: [
        '313 × 313 mm back plate mounted inside the AMS console. From left to right on the DIN rail: isolating switch SW1, circuit breaker ECB1, power supply PS, DRUMS CPU and ethernet switch ES; line filter RF and terminal block TB below.',
        'The AMS cable lands on CPU eth0, the internet cable on switch port 4, and the supplies on the terminal block.',
      ],
      table: 'facts',
    },
    {
      id: 'room', title: 'DRUMS in the ECR', cam: 'room', focus: 'all',
      body: [
        'The engines (DG#1–3) already report to the AMS over RS-422 vessel cabling (yellow). DRUMS-EAD is a plate inside the AMS console in the engine control room and reads everything from the AMS.',
        'Click any cable to see its type and both ends.',
      ],
    },
    {
      id: 'engines', title: 'RS-422: engines to AMS', cam: 'engines', focus: ['DG1', 'DG2', 'DG3'],
      body: [
        'Each engine control unit (ECU 1–3) is connected to the AMS over RS-422 by the existing vessel cabling, run on the cable tray into the engine control room.',
        'This cabling belongs to the vessel / AMS maker. DRUMS needs no extra cable to the engines.',
      ],
      table: 'cables',
    },
    {
      id: 'power', title: '24 VDC power', cam: 'ecr', focus: ['PRI', 'BAK'],
      body: ['Two 24 VDC supplies, up to 6 A each, as on DRUMS-EDA: the primary supply and the backup supply on the ECR wall, each on a (FA-)TPYC-4 4 mm² cable run on the cable tray and down into the AMS console. Primary to terminals + / −, backup to spare terminals 3 (+) / 4 (−).'],
      table: 'cables',
    },
    {
      id: 'internet', title: 'Ethernet cable', cam: 'ecr', focus: ['NET'],
      body: ['A CAT6 F/UTP cable from the computer network server rack, on the cable tray and down into the AMS console, to port 4 of the DRUMS ethernet switch. DRUMS gets its address by DHCP.'],
      table: 'cables',
    },
    {
      id: 'ams', title: 'AMS to DRUMS: Modbus TCP', cam: 'console', focus: ['AMS'],
      body: ['Inside the AMS console, one CAT6 F/UTP cable from the AMS network port to DRUMS CPU eth0. DRUMS reads the AMS over Modbus TCP.'],
      table: 'cables',
    },
  ],
}
