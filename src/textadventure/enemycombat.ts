import { ref } from "vue"

interface Enemy {
  name: string
  hp: number
  attack: number
  attackSpeed: number
}

type Enemies = Record<string, Enemy>


export function useCombat(enemies: Enemies) {
  const enemyHP = ref(0)
  const activeEnemy = ref<Enemy | null>(null)

  function startCombat(enemyKey: string) {
    const enemy = enemies[enemyKey]
    activeEnemy.value = { ...enemy } //WHAt?
    enemyHP.value = enemy.hp
    console.log(`Starting combat with ${enemy.name}`)
  }

  return { activeEnemy, enemyHP, startCombat }
}
