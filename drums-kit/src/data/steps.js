// Guided steps for each model and mode.
// show: which build stages are visible ('parts' = everything ghosted, otherwise the stages listed)
// focus: components highlighted and framed by the camera
// table: a named table rendered by the step panel
// sim: simulator shown under the step text
// view: camera preset; door: 'open' | 'closed'; external: show ship-side equipment

const ALL = ['enclosure', 'rails', 'power', 'devices', 'terminal']

export const steps = {
  EDA: {
    install: [
      {
        id: 'site', title: 'Location and clearance', show: ALL, view: 'side', door: 'closed', external: false, table: 'facts',
        body: [
          'The EDA cabinet hangs on a wall in the engine control room. Keep at least 600 mm free in front of the door and at least 1300 mm between the bottom of the cabinet and the floor for maintenance.',
          'Mount on the four lugs (Ø10 holes, 350 mm apart horizontally). The cabinet weighs about 20 kg.',
        ],
        photos: ['front'],
      },
      {
        id: 'ship-power', title: 'Ship power', show: ALL, external: true, focus: ['TB', 'SW1', 'SW2'], view: 'bottom', door: 'open', table: 'extPower', cables: 'power',
        body: [
          'Two 24 VDC supplies come from the ship: primary supply to terminals 1 (+) and 2 (−), backup supply to terminals 3 (+) and 4 (−). Each may supply up to 6 A. Use (FA-)TPYC-4, 4 mm².',
          'Keep SW1 and SW2 open while connecting. Check polarity and measure 24 V on each pair before closing any switch.',
        ],
        photos: ['bottomOut', 'tb'],
      },
      {
        id: 'engines', title: 'Engine RS-422 links', show: ALL, external: true, focus: ['DAG1', 'DAG2', 'DAG3', 'TB'], view: 'bottom', door: 'open', table: 'rs485', sim: 'rs485', cables: 'rs485',
        body: [
          'Each engine control unit (ECU 1–3) has a Modbus RTU slave on terminals 11–15 (TX+, TX−, RX+, RX−, SG). Run one TTYC-4C from each ECU to the cabinet.',
          'The pairs cross over: the ECU transmits into the gateway’s receive pair and the other way round. Shield and SG as per the drawing. Practise the connection in the simulator.',
        ],
      },
      {
        id: 'network', title: 'AMS and internet', show: ALL, external: true, focus: ['LR1', 'LR2', 'CPU', 'ES'], view: 'bottom', door: 'open', table: 'ethernet', sim: 'network', cables: 'lan',
        body: [
          'LR1 (internet) takes a CAT5/6 cable from the computer network server rack. LR2 (AMS) is used when the AMS is connected directly to the panel; the AMS then joins the panel network 192.168.100.0/24.',
          'Having internet on board is not the same as having the cable at the panel. Check that the cable is actually run and live.',
        ],
        note: 'Drawing option 2: DRUMS is connected to the network server rack, the rack provides the internet connection, and the AMS connects directly to the DRUMS panel.',
        photos: ['bottomIn', 'bottomOut'],
      },
      {
        id: 'power-up', title: 'Power up', show: ALL, external: true, focus: ['PL1', 'PL2', 'PL3', 'HMI'], view: 'door', door: 'closed', sim: 'power',
        body: [
          'Close SW1, then SW2. PL1 and both supply lamps must come on, then the HMI starts. Open each switch in turn to check that the panel stays up on the other supply.',
        ],
        photos: ['lamps'],
      },
      {
        id: 'commission', title: 'Commissioning checks', show: ALL, external: true, view: 'front', door: 'open',
        checklist: [
          'Primary and backup supply polarity and voltage measured',
          'Both supplies tested one at a time (PL1 stays on)',
          'Each gateway receives data from its engine',
          'HMI shows live values for all three engines',
          'CPU reaches the internet through LR1',
          'Data arrives on the server and in the dashboard',
          'Vessel, engine serials and channel list recorded for the dashboard',
          'Door closed, cable entry sealed, photos taken for the report',
        ],
        body: ['Go through the list with the ship’s engineer. A tick is kept in this browser so you can come back to it.'],
      },
    ],
  },
  EAD: {
    install: [
      {
        id: 'site', title: 'Location', show: ALL, external: true, view: 'front', table: 'facts',
        body: ['The EAD back plate is fixed inside the engine control room console, close to the AMS so the Ethernet run is short.'],
        photos: ['interior'],
        flag: 'Please send a photo of the plate installed in the H-429 console for this step.',
      },
      {
        id: 'ship-power', title: 'Ship power', show: ALL, external: true, focus: ['TB', 'SW1'], view: 'front', table: 'extPower', cables: 'power',
        body: ['The shipyard brings two 24 VDC supplies with (FA-)TPYC-4, 4 mm²: the primary supply to terminals + and −, the backup supply to spare terminals 3 (+) and 4 (−). Keep SW1 open while connecting and check polarity first.'],
      },
      {
        id: 'ams', title: 'AMS link', show: ALL, external: true, focus: ['CPU'], view: 'front', table: 'ams', sim: 'network', cables: 'lan',
        body: [
          'Run CAT6 F/UTP from the AMS to CPU eth0. The CPU uses an address on the AMS network (192.168.100.x) that no AMS station uses.',
          'The AMS answers on the addresses listed. Try a wrong address in the simulator to see what happens.',
        ],
        flag: 'Which machinery does each AMS address serve (for example DG1–3 and main engines PORT/STBD)? Please confirm.',
      },
      {
        id: 'internet', title: 'Vessel internet', show: ALL, external: true, focus: ['ES'], view: 'front', table: 'ethernet', cables: 'lan',
        body: ['Bring the vessel internet to switch port 4. CPU eth1 is already patched to port 5 and picks up an address by DHCP.'],
      },
      {
        id: 'commission', title: 'Commissioning checks', show: ALL, external: true, view: 'front',
        checklist: [
          'Primary and backup supply polarity and voltage measured',
          'CPU reaches every AMS address',
          'Modbus TCP values read and match the AMS screen',
          'CPU reaches the internet (DHCP address on eth1)',
          'Data arrives on the server and in the dashboard',
          'Photos taken for the report',
        ],
        body: ['Go through the list with the ship’s engineer. Ticks are kept in this browser.'],
      },
    ],
  },
}

// Customer view: what the owner and shipyard need to know, without internal wiring detail.
export const shipScope = {
  EDA: [
    ['Primary supply 24 VDC / 6 A', '(FA-)TPYC-4, 4 mm²', 'Terminals 1 (+) / 2 (−)'],
    ['Backup supply 24 VDC / 6 A', '(FA-)TPYC-4, 4 mm²', 'Terminals 3 (+) / 4 (−)'],
    ['ECU 1–3 (DG#1–3), Modbus RTU', '3 × TTYC-4C', 'Terminals 33–47'],
    ['Internet from network server rack', 'CAT5/6', 'LR1 (RJ45)'],
    ['AMS', 'CAT5/6, Modbus TCP', 'LR2 (RJ45)'],
  ],
  EAD: [
    ['Primary supply 24 VDC / 6 A', '(FA-)TPYC-4, 4 mm²', 'Terminals + / −'],
    ['Backup supply 24 VDC / 6 A', '(FA-)TPYC-4, 4 mm²', 'Terminals 3 (+) / 4 (−)'],
    ['AMS', 'CAT6 F/UTP, Modbus TCP', 'CPU eth0'],
    ['Vessel internet', 'CAT6 F/UTP', 'Switch port 4'],
  ],
}
