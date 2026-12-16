// Customer / installer story: Overview (DRUMS system + EDA vs EAD side by side) and Arrangement (3D engine room).
// `hi` lists the overview nodes/links to highlight; `focus` lists cable ids (same ids as data/drawings.js).
// Overview is one shared story for both models: the diagram shows EDA and EAD together.
// Overview has no model choice: 3 views (the system, what is the same, what is different).

const SHORE = ['net', 'l-cloud', 'server', 'ai', 'l-ai', 'web', 'l-web', 'user', 'l-user', 'keys']

const story = [
  {
    id: 'system', title: 'DRUMS', hi: ['eda-drums', 'ead-drums', 'eda-lane', 'ead-lane'],
    body: [
      'DRUMS (Daikai Remote Ubiquitous Monitoring System) is a complete monitoring system, including a hardware unit on board that collects the engine or machinery data, and a platform on shore that stores, analyses and shows the data’s insights.',
    ],
    note: 'DRUMS only reads data. It never controls, starts or stops any engine or machinery.',
    after: ['There are two models of DRUMS hardware units: EDA and EAD.'],
  },
  {
    id: 'same', title: 'What the two models share',
    hi: ['eda-lane', 'ead-lane', 'eda-drums', 'ead-drums', 'l-eda-net', 'l-ead-net', 'keys', ...SHORE],
    body: [
      'Both models are built around the same DRUMS CPU, a computer board made by Daikai.',
      'Both send the data the same way: through the vessel internet to the Daikai data server.',
    ],
  },
  {
    id: 'diff', title: 'What is different',
    hi: ['eda-lane', 'ead-lane', 'eda-src', 'ead-src', 'eda-ams', 'ead-ams', 'l-eda-src', 'l-eda-ams', 'l-ead-src', 'l-ead-ams', 'eda-drums', 'ead-drums'],
    body: [
      'DRUMS-EDA is our standard model.',
      'The difference is where the data comes from: DRUMS-EDA collects data directly from the engines, while DRUMS-EAD collects data through the AMS. That decides the data quality, the data collection interval, the cost of the DRUMS unit and the installation work.',
    ],
    table: 'prosCons',
  },
]

export const overview = { EDA: story, EAD: story }

// Panel tables for the Overview
export const layerRows = [
  ['On board · hardware', 'DRUMS-EDA or DRUMS-EAD: reads, records, compresses, encrypts and sends the data', true],
  ['Link', 'Vessel internet, encrypted files', false],
  ['On shore · Daikai server', 'Secure storage of every reading', false],
  ['On shore · analysis & AI', 'Trends, comparisons between engines, early warnings', false],
  ['On shore · web dashboard', 'Fleet overview, engine pages with live values, history graphs', false],
]

export const sameRows = [
  ['Job', 'Read, record on board, compress, encrypt, send to shore'],
  ['Safety', 'Read only, never controls the machinery'],
  ['Computer', 'DRUMS CPU (Daikai in-house board) and an industrial ethernet switch'],
  ['Power', 'Two 24 VDC supplies, primary + backup, up to 6 A each, (FA-)TPYC-4 4 mm²'],
  ['Internet', 'One network cable from the vessel network server rack'],
  ['Offline', 'Keeps recording when the internet is down'],
  ['Shore side', 'Same Daikai server, analysis & AI and web dashboard'],
]

// Pros and cons shown on the "What is different" view
export const prosCons = [
  {
    id: 'EDA', title: 'DRUMS-EDA', tag: 'Standard',
    pros: ['Raw data straight from each engine', 'Fast: data as often as every 2 seconds'],
    cons: ['Only for newbuilding projects', 'Installation and wiring need more coordination between the shipyard, ship designer, AMS maker and Daikai'],
  },
  {
    id: 'EAD', title: 'DRUMS-EAD',
    pros: ['Simpler hardware', 'Simple installation'],
    cons: ['Not raw engine data: the values come as the AMS provides them', 'Data rate is limited by the AMS'],
  },
]

// [aspect, EDA, EAD]
export const compareRows = [
  ['Reads from', 'Each engine ECU directly (RS-422, Modbus RTU); also sends the data to the AMS', 'The AMS only (Modbus TCP)'],
  ['Form', 'Wall cabinet 400 × 600 × 250 mm, IP65, about 20 kg', 'Back plate 313 × 313 mm'],
  ['Place on board', 'On the ECR wall', 'Inside the AMS console in the ECR'],
  ['New cables to the engines', 'One TTYC-4C per engine', 'None, the vessel’s AMS cabling is used'],
  ['Inside', 'One data gateway per engine, 8-port switch, redundancy module', 'CPU and 5-port switch, no gateways'],
  ['On board display', 'Touch panel and three supply lamps on the door', 'None (inside the console)'],
  ['Shipyard cables', '2 × power, internet, AMS, one per engine', '2 × power, internet'],
  ['Reference build', 'DONGBAC DB66-02', 'H-429, Passenger/Ro-Ro'],
]

export const storyPhotos = {
  ecr: 'photos/eda-in-ecr.jpg', front: 'photos/eda-photo-5.jpg', console: 'photos/ead-in-console.jpg', plate: 'photos/ead-h429-installed.jpg',
  dash: 'photos/dashboard.jpg', graph: 'photos/graph.jpg',
}

// Arrangement: a short tour per model: where DRUMS is, how it is installed, what it needs.
// Technical detail (terminals, IPs, cable types) is kept out of these views on purpose.
export const onboard = {
  EDA: [
    {
      id: 'where', title: 'Where: the engine control room', cam: 'room', focus: 'all',
      body: [
        'DRUMS-EDA is a wall cabinet in the engine control room (ECR).',
        'Its cables come from the engine room and the ECR along the cable tray.',
      ],
    },
    {
      id: 'how', title: 'How it is installed', cam: 'cabinet', focus: 'all',
      body: [
        'The cabinet is mounted on the ECR wall. All cables come in from the bottom.',
        'On the door: three power lamps and a touch screen with live engine data.',
        'Tick Open cabinet door (top right) to look inside.',
      ],
    },
    {
      id: 'needs', title: 'What DRUMS needs', cam: 'ecr', focus: 'all',
      body: ['Only a few cables. Hover a line below to light up its cable.'],
      table: 'needs',
    },
  ],
  EAD: [
    {
      id: 'where', title: 'Where: inside the AMS console', cam: 'room', focus: 'all',
      body: [
        'DRUMS-EAD is a small plate inside the AMS console in the engine control room (ECR).',
        'The engines already send their data to the AMS on the ship’s own cables.',
      ],
    },
    {
      id: 'how', title: 'How it is installed', cam: 'plate', focus: 'all',
      body: [
        'The plate is mounted inside the AMS console, next to the AMS, so it takes no extra space in the room.',
        'Its cables are brought into the console.',
      ],
    },
    {
      id: 'needs', title: 'What DRUMS needs', cam: 'ecr', focus: 'all',
      body: ['Only a few cables. Hover a line below to light up its cable.'],
      table: 'needs',
    },
  ],
}

// What DRUMS needs on board, per model: [colour, what, plain description, cable id prefix]
export const needs = {
  EDA: [
    ['#e5484d', 'Power', 'Main and backup supply, 24 VDC', /^(PRI|BAK)$/],
    ['#2f8ff0', 'Internet', 'One network cable from the server rack', /^NET$/],
    ['#f2b705', 'Engine data', 'One cable from each engine', /^ENG\d$/],
    ['#2f8ff0', 'AMS', 'One network cable: DRUMS sends the data to the AMS', /^AMS$/],
  ],
  EAD: [
    ['#e5484d', 'Power', 'Main and backup supply, 24 VDC', /^(PRI|BAK)$/],
    ['#2f8ff0', 'Internet', 'One network cable from the server rack', /^NET$/],
    ['#2f8ff0', 'AMS', 'One short cable from the AMS, inside the console', /^AMS$/],
  ],
}

// Plain name and one-line description of a cable, for the hover tip and click card
export function plainCable(modelId, c) {
  const n = c.id.match(/\d+$/)?.[0]
  if (/^ENG/.test(c.id)) return { name: `Engine data · DG#${n}`, text: `From engine DG#${n} to DRUMS` }
  if (/^DG/.test(c.id)) return { name: `Engine data · DG#${n}`, text: `From engine DG#${n} to the AMS, on the ship’s own cable` }
  if (c.id === 'PRI') return { name: 'Main power', text: 'Main 24 VDC supply to DRUMS' }
  if (c.id === 'BAK') return { name: 'Backup power', text: 'Backup 24 VDC supply to DRUMS' }
  if (c.id === 'NET') return { name: 'Internet', text: 'From the network server rack to DRUMS' }
  if (c.id === 'AMS') return modelId === 'EDA'
    ? { name: 'AMS link', text: 'DRUMS sends the engine data to the AMS' }
    : { name: 'AMS link', text: 'DRUMS reads the data from the AMS' }
  return { name: c.id, text: '' }
}
