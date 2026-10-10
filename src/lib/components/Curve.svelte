<script>
  import blue from '$lib/images/shapes/blue.png?enhanced';
  import green from '$lib/images/shapes/green.png?enhanced';
  import pink from '$lib/images/shapes/pink.png?enhanced';
  import yellow from '$lib/images/shapes/yellow.png?enhanced';

  let { color } = $props();

  const images = { blue, green, pink, yellow };
</script>

{#if images[color]}
  <enhanced:img src={images[color]} class="curve--{color} curve" alt="" />
{:else}
  <p>Add props color.</p>
{/if}
