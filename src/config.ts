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
  },
}
export const repositoryUrl = 'https://github.com/Sangarshanan/riyaz'
export const credits = {
  Tanpura: { artist: 'Delhite Gurdeep', channel: 'https://www.youtube.com/@delhitegurdeep' },
  Tabla: { artist: 'TABLA LOOP STUDIO', channel: 'https://www.youtube.com/@TABLALOOPSTUDIO/videos' },
}
