<script lang="ts">
  import Menu from "./Menu.svelte";
  import { getCurrentScene } from "./stores/state.svelte";
  import p5 from "p5";

  let canvasParent: HTMLDivElement;
  let instance: p5;

  $effect(() => {
    if (instance) instance.remove();
    instance = new p5(getCurrentScene(), canvasParent);
  });
</script>

<div class="flex p-5 bg-blue-100 h-screen w-full">
  <Menu />
  <div class="ml-10 p-5 border-2 border-blue-900 h-fit" bind:this={canvasParent}></div>
</div>
