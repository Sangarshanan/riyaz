<script lang="ts">
  import { tracks, type Instrument } from '../Transport/sound.svelte'

  let { instrument }: { instrument: Instrument } = $props()
  const track = $derived(tracks[instrument])
  const level = $derived(track.volume ?? 100)
</script>

<label>
  Volume
  <input type="range" min="0" max="100" step="1" value={level}
    aria-label="{instrument} volume" aria-valuetext="{level}%"
    disabled={!track.player} style:--level="{level}%"
    oninput={event => track.setVolume(event.currentTarget.valueAsNumber)} />
  <span>{level}%</span>
</label>

<style>
  label { display: flex; align-items: center; gap: 14px; margin: -4px 0 12px }
  span { width: 43px; text-align: right; color: var(--gray); font-size: 14px; font-variant-numeric: tabular-nums }
  input { flex: 1; min-width: 0; appearance: none; cursor: pointer; margin: 0; height: 36px;
    background: linear-gradient(to right, var(--ink) var(--level), var(--line) var(--level)) center / 100% 3px no-repeat }
  input:disabled { opacity: .4; cursor: wait }
  input::-webkit-slider-thumb { appearance: none; width: 16px; height: 16px; background: var(--ink); border-radius: 50% }
  input::-moz-range-thumb { width: 16px; height: 16px; background: var(--ink); border-radius: 50%; border: 0 }
</style>
