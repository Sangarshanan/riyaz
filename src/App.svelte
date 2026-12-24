<script lang="ts">
  import Credits from './components/Credits/Credits.svelte'
  import Transport from './components/Transport/Transport.svelte'
  import Controls from './components/Controls/Controls.svelte'
  import Tabla from './components/Tabla/Tabla.svelte'
  import Video from './components/Video/Video.svelte'
  import { defaults, getTanpuraSource, tunings, tanpuraVideos, type Tuning } from './config'

  let settings = $state({ ...defaults })
  const tuningKeys = Object.keys(tunings) as Tuning[]
</script>

<header class="row">
  <div class="brand"><img src="/mark.svg" alt="" />Riyaz</div>
  <Transport />
  <Credits />
</header>
<main>
  <Controls bind:settings />
  <div class="players">
    <section aria-label="Tanpura">
      <div class="row"><h1>Tanpura</h1><Transport instrument="Tanpura" /></div>
      <fieldset>
        <legend>Tuning</legend>
        <div class="modes">
          {#each tuningKeys as key}
            <button aria-pressed={settings.tuning === key} disabled={!tanpuraVideos[key][settings.pitch]}
              onclick={() => settings.tuning = key}>
              {key} <span>{tunings[key]}</span>
            </button>
          {/each}
        </div>
      </fieldset>
      <Video instrument="Tanpura" id={tanpuraVideos[settings.tuning][settings.pitch]} label="{settings.pitch} {settings.tuning}"
        source={getTanpuraSource(tanpuraVideos[settings.tuning][settings.pitch])} />
    </section>
    <Tabla bind:settings />
  </div>
  <p>Press play on either video to practice solo, or use Play all to practice together.</p>
</main>

<style>
  @media (max-width: 580px) {
    header { height: auto; flex-wrap: wrap; row-gap: 10px; padding: 10px 0 14px }
  }
  .modes { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px }
  .modes span { font-size: 14px; opacity: .73; font-weight: 400; margin-left: 4px }
  p { color: var(--gray); font-size: 14px; text-align: center; margin: 0; line-height: 1.5 }
</style>
