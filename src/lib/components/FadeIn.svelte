<script>
  import { fadeScale } from '$lib/transitions.js';

  let { delay = 0, children } = $props();
</script>

<div in:fadeScale={{ delay: delay * 1000, duration: 500 }}>
  {@render children?.()}
</div>
