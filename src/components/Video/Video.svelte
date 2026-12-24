<script lang="ts">
  import { credits } from '../../config'
  import { connectPlayer } from '../Transport/sound.svelte'
  import Volume from '../Volume/Volume.svelte'
  let { instrument, id, label, source = credits[instrument] }: {
    instrument: keyof typeof credits, id: string | undefined, label: string,
    source?: { artist: string, channel: string }
  } = $props()
</script>

<figure>
  {#if id}
    <Volume {instrument} />
    {#key id}
      <iframe {@attach frame => connectPlayer(frame, instrument)} title="{instrument} · {label} by {source.artist}"
        src="https://www.youtube-nocookie.com/embed/{id}?playsinline=1&loop=1&playlist={id}&enablejsapi=1&origin={encodeURIComponent(location.origin)}"
        referrerpolicy="strict-origin-when-cross-origin"
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"></iframe>
    {/key}
    <figcaption class="row">
      <a href={source.channel} target="_blank" rel="noreferrer">{source.artist}</a>
      <a href="https://www.youtube.com/watch?v={id}" target="_blank" rel="noreferrer">Open on YouTube ↗</a>
    </figcaption>
  {:else}
    <p role="status">No {instrument} video available for {label}.</p>
  {/if}
</figure>

<style>
  figure { margin: 0; min-width: 0 }
  iframe { display: block; width: 100%; aspect-ratio: 16/9; min-height: 200px; border: 0; background: var(--hover) }
  figcaption { margin-top: 12px; font-size: 14px; gap: 8px; flex-wrap: wrap }
  a { color: inherit; text-decoration: none }
  a:hover { text-decoration: underline }
  p { line-height: 1.6; margin: 0; padding: 22px; background: var(--hover); border-radius: 12px }
</style>
