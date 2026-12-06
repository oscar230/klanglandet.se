<script>
  import blue from '$lib/images/shapes/blue.png?enhanced';
  import green from '$lib/images/shapes/green.png?enhanced';
  import pink from '$lib/images/shapes/pink.png?enhanced';
  import yellow from '$lib/images/shapes/yellow.png?enhanced';

  /**
 * `placement` is optional. The presets are the positions several pages share:
 * 'top-right' (flipped, hangs from the top corner), 'bottom-right' and
 * 'bottom-left'. Pages with their own arrangement leave it out and position
 * the curve themselves with :global(.curve--<color>).
 */
  let { color, placement = null } = $props();

  const images = { blue, green, pink, yellow };
</script>

{#if Object.hasOwn(images, color)}
  <enhanced:img src={images[color]} class={['curve', `curve--${color}`, placement && `curve--${placement}`]} alt="" />
{/if}

<style>
  .curve--top-right {
    position: absolute;
    transform: rotateX(180deg);
    top: -1rem;
    right: -1rem;
    z-index: -1;
    max-width: 40%;
    height: auto;
  }

  .curve--bottom-right {
    position: absolute;
    right: -1rem;
    bottom: 0;
    height: 20%;
    width: auto;
    z-index: -1;
  }

  .curve--bottom-left {
    position: absolute;
    left: -1rem;
    bottom: 0;
    height: 50%;
    width: auto;
    z-index: -1;
  }

  @media screen and (max-width: 1024px) {
    .curve--top-right {
      max-width: 65%;
    }

    .curve--bottom-right,
    .curve--bottom-left {
      height: auto;
      max-width: 100%;
    }
  }
</style>
