<script lang="ts">
  import { defaults, pitches, tempoBandSize } from '../../config'
  import { getTablaSource, tablaVideos } from '../../tabla'
  import Video from '../Video/Video.svelte'
  import Transport from '../Transport/Transport.svelte'

  let { settings = $bindable() }: { settings: typeof defaults } = $props()
  const pitch = $derived(settings.tablaPitch || settings.pitch)
  const taals = $derived(tablaVideos[pitch])
  const taal = $derived(taals[settings.taal] ? settings.taal : Object.keys(taals)[0])
  const tempos = $derived(Object.keys(taals[taal]).map(Number))
  const bands = $derived([...new Set(tempos.map(n => Math.floor(n / tempoBandSize) * tempoBandSize))])
  const bpm = $derived(tempos.reduce((closest, tempo) =>
    Math.abs(tempo - settings.bpm) < Math.abs(closest - settings.bpm) ? tempo : closest))
</script>

<section aria-label="Tabla">
  <div class="row"><h2>Tabla</h2><Transport instrument="Tabla" /></div>
  <div class="controls">
    <label>Scale
      <select bind:value={settings.tablaPitch}>
        <option value="">Match · {settings.pitch}</option>
        {#each pitches as key}<option value={key}>{key}</option>{/each}
      </select>
    </label>
    <label>Taal
      <select value={taal} onchange={event => settings.taal = event.currentTarget.value}>
        {#each Object.keys(taals) as name}<option value={name}>{name}</option>{/each}
      </select>
    </label>
    <label>Tempo
      <select value={bpm} onchange={event => settings.bpm = Number(event.currentTarget.value)}>
        {#each bands as low}
          <optgroup label="{low}–{low + tempoBandSize - 1} BPM">
            {#each tempos.filter(tempo => tempo >= low && tempo < low + tempoBandSize) as tempo}
              <option value={tempo}>{tempo} BPM</option>
            {/each}
          </optgroup>
        {/each}
      </select>
    </label>
  </div>
  <Video instrument="Tabla" id={taals[taal][bpm]} label="{pitch} · {taal} · {bpm} BPM"
    source={getTablaSource(taals[taal][bpm])} />
</section>

<style>
  .controls { display: grid; gap: 8px; grid-template-columns: 1fr 1.35fr 1fr }
  label { min-width: 0 }
  select { width: 100%; padding: 0 8px; display: block; margin-top: 8px; cursor: pointer }
  @media (max-width: 980px) {
    .controls { gap: 5px }
    select { font-size: 14px; padding: 0 3px }
  }
</style>
