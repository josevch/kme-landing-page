<script lang="ts">
  import '../app.css';
  let { children } = $props();
</script>

<svelte:head>
  <meta name="theme-color" content="#0D0D0D" />
  <meta name="format-detection" content="telephone=no" />
</svelte:head>

<div class="min-h-screen bg-carbon overflow-hidden font-inter text-white">
  {@render children()}
</div>
