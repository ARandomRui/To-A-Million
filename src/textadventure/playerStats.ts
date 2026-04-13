import { ref } from 'vue'
import skillsDict from '@/textadventure/skills.json'

export function usePlayer() {
  const maxHP = ref(100)
  const currentHP = ref(maxHP.value)
  const currentCombatHP = ref(currentHP.value)
  const skills = ref<string[]>(['BasicAttack', 'BloodyStab'])

  function gainSkill(skill: string) {
    if (!skills.value.includes(skill) && skill in skillsDict) {
      skills.value.push(skill)
    }
  }

  function removeSkill(skill: string) {
    const index = skills.value.indexOf(skill)
    if (index !== -1) {
      skills.value.splice(index, 1)
    }
  }

  return { maxHP, currentHP, currentCombatHP, skills, gainSkill, removeSkill }
}
