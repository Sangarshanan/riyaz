<script lang="ts">
  import { tracks, toggleMute, type Instrument } from './sound.svelte'

  let { instrument }: { instrument?: Instrument } = $props()
  const targets = $derived(instrument ? [tracks[instrument]] : Object.values(tracks))
  const playing = $derived(targets.every(track => track.playing))
  const muted = $derived(targets.every(track => track.muted))
  const playLabel = $derived((playing ? 'Pause ' : 'Play ') + (instrument ?? 'all'))
  const muteLabel = $derived((muted ? 'Unmute ' : 'Mute ') + (instrument ?? 'all'))

  function togglePlayback() {
    const pause = playing
    for (const track of targets) {
      if (pause) track.player?.pauseVideo()
      else if (!track.playing) track.player?.playVideo()
    }
  }
</script>

<div class={instrument ? 'individual' : 'combined'} role="group" aria-label={instrument ?? 'Both instruments'}>
  <button class="play" disabled={!targets.every(track => track.player)} onclick={togglePlayback}
    aria-label={playLabel} title={playLabel}>
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {#if playing}<path d="M7 5h3v14H7zM14 5h3v14h-3z" />
      {:else}<path d="M6 4v16l13-8z" />{/if}
    </svg>
    {#if !instrument}{playLabel}{/if}
  </button>
  <button aria-pressed={muted} disabled={!targets.some(track => track.player)} onclick={() => toggleMute(instrument)}
    aria-label={muteLabel} title={muteLabel}>
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 9h4l5-4v14l-5-4H3z" />
      {#if muted}
        <path d="m16 10 5 5m0-5-5 5" />
      {:else}
        <path d="M16 9q2 3 0 6m3-9q5 6 0 12" />
      {/if}
    </svg>
    {#if !instrument}{muteLabel}{/if}
  </button>
</div>

<style>
  div { display: flex; gap: 8px }
  .combined { margin-left: auto; margin-right: 14px }
  button { display: flex; align-items: center; justify-content: center; gap: 7px; width: 126px; height: 40px; font-size: 15px }
  .play { color: white; background: var(--ink); font-weight: 500; border-radius: 9px }
  .play:hover { background: #383836 }
  .play svg { fill: currentColor; width: 16px }
  .individual button { width: 40px; border-radius: 50% }
  @media (max-width: 580px) {
    .combined { width: 100%; order: 1; margin: 0 }
    .combined button { flex: 1 }
  }
</style>
