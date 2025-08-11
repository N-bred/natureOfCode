<script lang="ts">
  import Select from "./Select.svelte";
  import { chapters, handleSceneSelect, getScenes, handleChapterSelect } from "./stores/state.svelte";
</script>

<div>
  <h1 class="text-5xl mb-5">P5 Playground</h1>

  <Select options={chapters} label="Select a Chapter" onChange={handleChapterSelect} />

  <Select options={getScenes()} label="Select a Scene" onChange={handleSceneSelect} />
</div>

<style>
</style>
