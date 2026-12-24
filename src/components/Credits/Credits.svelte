<script lang="ts">
  import { repositoryUrl, tanpuraChannels } from '../../config'
  import { tablaChannels } from '../../tabla'
  let dialog: HTMLDialogElement
</script>

<button class="credits" onclick={() => dialog.showModal()} aria-haspopup="dialog">
  <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.5"/></svg>
  Credits
</button>
<dialog bind:this={dialog} aria-labelledby="credits-title">
  <form method="dialog"><button class="round" aria-label="Close credits">×</button></form>
  <h2 id="credits-title">Credits</h2>
  <p>Source code</p>
  <a href={repositoryUrl} target="_blank" rel="noreferrer"><strong>Sangarshanan/riyaz</strong> on GitHub ↗</a>
  <p>Tanpura videos</p>
  <ul>
    {#each Object.values(tanpuraChannels) as source}
      <li><a href={source.channel} target="_blank" rel="noreferrer"><strong>{source.artist}</strong> on YouTube ↗</a></li>
    {/each}
  </ul>
  <p>Tabla videos</p>
  <ul>
    {#each Object.values(tablaChannels) as source}
      <li><a href={source.channel} target="_blank" rel="noreferrer"><strong>{source.artist}</strong> on YouTube ↗</a></li>
    {/each}
  </ul>
</dialog>

<style>
  .credits { display: flex; align-items: center; gap: 7px; padding: 10px 0 10px 10px; font-size: 15px }
  .credits:hover { text-decoration: underline; text-underline-offset: 4px }
  dialog { width: min(410px, 90vw); max-height: 85vh; overflow-y: auto; border: 1px solid var(--line); padding: 32px; border-radius: 16px; background: var(--paper); color: inherit }
  dialog::backdrop { background: #14141466 }
  form { float: right; font-size: 24px }
  h2 { font: 40px/1 var(--serif); margin: 0 }
  p { color: var(--gray); font-size: 14px; margin: 25px 0 6px }
  ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 6px }
  a { color: inherit; text-underline-offset: 4px }
</style>
