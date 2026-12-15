<script lang="ts">
  import { Button } from '$lib/components/ui/button/index.js'

  let count = $state(0)
</script>

<main class="mx-auto flex min-h-svh max-w-xl flex-col items-center justify-center gap-6 p-6">
  <h1 class="text-3xl font-semibold tracking-tight">lukaszw</h1>
  <Button onclick={() => count++}>Clicked {count} times</Button>
</main>
