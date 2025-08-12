<script lang="ts">
  import Select from "./Select.svelte";
  import {
    chapters,
    handleSceneSelect,
    getScenes,
    handleChapterSelect,
    selectedChapter,
    getCurrentScene,
    selectedScene,
  } from "./stores/state.svelte";
</script>

<div>
  <h1 class="text-5xl mb-5">P5 Playground</h1>

  <Select options={chapters} label="Select a Chapter" onChange={handleChapterSelect} value={chapters[selectedChapter.current]} />

  <Select options={getScenes()} label="Select a Scene" onChange={handleSceneSelect} value={getScenes()[selectedScene.current].name} />
</div>

<style>
</style>
