import { ref, computed } from "vue"

export interface Scene {
  text: string
  choices: Record<string, string>
}
export type Story = Record<string, Scene>

export function useStory(story: Story) {
  const current = ref<keyof Story>("start")
  const currentScene = computed(() => story[current.value])

  function goToScene(next: string) {
    current.value = next
  }
  function restart() {
    current.value = "start"
  }

  return { current, currentScene, goToScene, restart }
}
