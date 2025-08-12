import { usePersistedState } from "../hooks/usePersistedState.svelte";
import Chapters from "../providers/chapters";
import Scenes from "../providers/scenes";

export const chapters = Chapters;

export const selectedChapter = usePersistedState("p5selectedChapter", 0);
let scenes = $derived(Scenes[selectedChapter.current]);
export const selectedScene = usePersistedState("p5selectedScene", 0);
let currentScene: (p5: P5) => void = $derived(scenes[selectedScene.current].scene);

export const getScenes = () => scenes;
export const getCurrentScene = () => currentScene;

export const handleChapterSelect = (e: Event) => {
  const target = e.target as HTMLSelectElement;
  selectedChapter.current = target.selectedIndex;
  selectedScene.current = 0;
};

export const handleSceneSelect = (e: Event) => {
  const target = e.target as HTMLSelectElement;
  selectedScene.current = target.selectedIndex;
};
