interface Player {
  playVideo(): void
  pauseVideo(): void
  isMuted(): boolean
  mute(): void
  unMute(): void
  getVolume(): number
  setVolume(value: number): void
  destroy(): void
}

interface PlayerEvents {
  onReady(event: { target: Player }): void
  onStateChange(event: { target: Player, data: number }): void
}

declare global {
  interface Window {
    onYouTubeIframeAPIReady: () => void
    YT?: { Player: new (frame: HTMLIFrameElement, options: { events: PlayerEvents }) => Player }
  }
}

const syncIntervalMs = 500
const youtubeReady = new Promise<void>(resolve => {
  if (window.YT?.Player) return resolve()
  window.onYouTubeIframeAPIReady = resolve
  const script = document.createElement('script')
  script.src = 'https://www.youtube.com/iframe_api'
  document.head.append(script)
})

class Track {
  player = $state.raw<Player>()
  playing = $state(false)
  muted = $state(false)
  volume = $state<number>()
  lastVolumeChange = 0

  setVolume(value: number) {
    this.volume = value
    this.lastVolumeChange = performance.now()
    this.player?.setVolume(value)
    if (this.muted) this.player?.mute()
  }

  setMuted(value: boolean) {
    this.muted = value
    if (value) this.player?.mute()
    else this.player?.unMute()
  }
}

export const tracks = { Tanpura: new Track(), Tabla: new Track() }
export type Instrument = keyof typeof tracks
let tracksToRestore: Track[] | undefined

export function toggleMute(instrument?: Instrument) {
  if (instrument) {
    tracksToRestore = undefined
    const track = tracks[instrument]
    track.setMuted(!track.muted)
    return
  }
  const all = Object.values(tracks)
  const audible = all.filter(track => !track.muted)
  if (audible.length) {
    tracksToRestore = audible
    for (const track of audible) track.setMuted(true)
  } else {
    for (const track of tracksToRestore ?? all) track.setMuted(false)
    tracksToRestore = undefined
  }
}

export function connectPlayer(frame: HTMLIFrameElement, instrument: Instrument) {
  const track = tracks[instrument]
  let instance: Player | undefined
  let disposed = false
  let syncTimer: ReturnType<typeof setInterval>
  youtubeReady.then(() => {
    if (disposed || !window.YT) return
    instance = new window.YT.Player(frame, {
      events: {
        onReady({ target }) {
          if (disposed) return
          track.player = target
          if (track.volume === undefined) {
            track.volume = target.getVolume()
            if (track.muted) target.mute()
          } else track.setVolume(track.volume)
          // Let pending volume changes reach YouTube.
          syncTimer = setInterval(() => {
            if (performance.now() - track.lastVolumeChange < syncIntervalMs) return
            track.volume = target.getVolume()
            const muted = target.isMuted()
            if (muted !== track.muted) {
              track.muted = muted
              tracksToRestore = undefined
            }
          }, syncIntervalMs)
        },
        onStateChange({ data }) {
          if (!disposed) track.playing = data === 1 || data === 3
        }
      }
    })
  })

  return () => {
    disposed = true
    clearInterval(syncTimer)
    track.player = undefined
    track.playing = false
    instance?.destroy()
  }
}
