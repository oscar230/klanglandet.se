<script>
  let { color } = $props();

  const colors = ['green', 'blue', 'yellow', 'pink'];
</script>

{#if colors.includes(color)}
  <img src="/images/shapes/{color}.png" class="curve--{color} curve" alt="" />
{:else}
  <p>Add props color.</p>
{/if}
