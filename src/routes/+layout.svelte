<script lang="ts">
  import '../app.css';
  let { children } = $props();
</script>

<div class="min-h-screen bg-carbon overflow-hidden font-inter text-white">
  {@render children()}
</div>
