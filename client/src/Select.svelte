<script lang="ts">
  const { label, options, onChange, value } = $props();
</script>

<!-- wrapper provides custom arrow -->
<label for="fruit" class="block text-sm font-medium text-slate-700 mb-2">{label}</label>

<div class="relative inline-block w-64 mb-5">
  <select
    value={value}
    onchange={onChange}
    class="appearance-none w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg py-2 pl-3 pr-10 text-sm text-slate-900 dark:text-slate-100
           focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 transition-shadow"
  >
    {#each options as option}
      {#if typeof option === "object"}
        <option value={option.name}>{option.name}</option>
      {:else}
        <option value={option}>{option}</option>
      {/if}
    {/each}
  </select>

  <!-- custom arrow -->
  <div class="pointer-events-none absolute inset-y-0 right-2 flex items-center">
    <svg class="h-4 w-4 text-slate-400" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5">
      <path d="M6 8l4 4 4-4" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  </div>
</div>
