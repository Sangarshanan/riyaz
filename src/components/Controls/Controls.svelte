<script lang="ts">
  import { defaults, pitches, tanpuraVideos } from '../../config'

  let { settings = $bindable() }: { settings: typeof defaults } = $props()
</script>

<fieldset>
  <legend>Scale <span>(Sa)</span></legend>
  <button class="reset" onclick={() => settings = { ...defaults }}>
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/></svg>
    Reset
  </button>
  <div class="notes">
    {#each pitches as pitch}
      <button aria-pressed={settings.pitch === pitch} disabled={!tanpuraVideos[settings.tuning][pitch]}
        onclick={() => settings.pitch = pitch}>{pitch}</button>
    {/each}
  </div>
  {#if settings.tuning === 'Ma'}
    <small>Ma is available from C through E. Select Pa for all 12 pitches.</small>
  {/if}
</fieldset>

<style>
  fieldset { position: relative; padding-top: 6px }
  span, small { color: var(--gray); font-weight: 400 }
  small { display: block; margin-top: 8px }
  .reset { position: absolute; right: 0; top: -34px; display: flex; align-items: center; gap: 5px; font-size: 14px; padding: 5px 0 5px 10px }
  .reset:hover { text-decoration: underline }
  .reset svg { width: 16px }
  .notes { display: grid; gap: 8px; grid-template-columns: repeat(12, 1fr) }
  .notes button { font-size: 17px }
  @media (max-width: 760px) {
    .notes { grid-template-columns: repeat(6, 1fr); gap: 6px }
    .notes button { height: 38px; font-size: 16px }
  }
</style>
