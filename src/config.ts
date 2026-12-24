export const pitches = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B']
export const tunings = { Pa: 'Pancham', Ma: 'Madhyam' }
export type Tuning = keyof typeof tunings

export const defaults = { pitch: 'C', tuning: 'Pa' as Tuning, tablaPitch: '', taal: 'Keherwa', bpm: 110 }
export const tempoBandSize = 50
export const tanpuraVideos: Record<Tuning, Partial<Record<string, string>>> = {
  Pa: {
    C: 'gvgFhc3znTk', 'C♯': 'e66mCMLj7yI', D: 'gmvJK05arjo', 'D♯': 'yYaYj7B3S2A',
    E: '0cG-y9hjmn8', F: 'sR5vOoqYnQY', 'F♯': 'Hs6Np_H5yOk', G: '_xUDgVV9qmo',
    'G♯': '5lmrTaApMYI', A: '84gfqGXxpDE', 'A♯': 'SgTq2JzhRi4', B: 'gcfRIrxl0Rw',
  },
  Ma: {
    C: 'feej7rxg0_4', 'C♯': 'v8kVTy7nZT4', D: 'WF1S4ITahG0', 'D♯': 'ER5WG-OT3K0', E: 'Lx1QWZETuXI',
    F: '7vxe5_Nmge8', 'F♯': 'wCdxBElxlCE', G: '8ny6kbYI5ok', 'G♯': 'vAb1G7kcP1A',
    A: 'cnu_3gEIFIc', 'A♯': '5ACPB8WyO7k', B: '-8iVXsvdFD4',
  },
}
export const tanpuraChannels = {
  delhitegurdeep: { artist: 'Delhite Gurdeep', channel: 'https://www.youtube.com/@delhitegurdeep' },
  deepikabhidebhagwat: { artist: 'Deepika Bhide Bhagwat', channel: 'https://www.youtube.com/@deepikabhidebhagwat_official' },
} as const
const deepikaMaIds = new Set(['7vxe5_Nmge8', 'wCdxBElxlCE', '8ny6kbYI5ok', 'vAb1G7kcP1A', 'cnu_3gEIFIc', '5ACPB8WyO7k', '-8iVXsvdFD4'])
export const getTanpuraSource = (id?: string) =>
  tanpuraChannels[id && deepikaMaIds.has(id) ? 'deepikabhidebhagwat' : 'delhitegurdeep']
export const repositoryUrl = 'https://github.com/Sangarshanan/riyaz'
export const credits = {
  Tanpura: tanpuraChannels.delhitegurdeep,
  Tabla: { artist: 'TABLA LOOP STUDIO', channel: 'https://www.youtube.com/@TABLALOOPSTUDIO/videos' },
}
