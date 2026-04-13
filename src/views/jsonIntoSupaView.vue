<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { supabase } from '../lib/supabase'
import data from '../textadventure/skills.json?raw'

/*To future me on this forgotten relic:
1. You need to somehow solve all problems
2. MAke it able to uplaod json and maybe show it somewhere
3. Create a table to show before uplaoding to supabase
4. ALSO make the elements to its own components somethin like that
*/
const current = ref<string>(data)
const elementToBeProcessed = ref('')

async function processData() {
  const obj = JSON.parse(current.value)
  const headers = [];
  const values = [];
  deepLoop_dataOnlyStyle(obj, headers, values)
}

document.getElementById('fileInput')?.addEventListener('change', function (event) {
  const target = event.currentTarget as HTMLInputElement
  if (!target.files) return

  const file = target.files[0]
  if (!file) return

  if (file.type !== 'application/json' && !file.name.endsWith('.json')) {
    alert('Please select a JSON file.')
    return
  }

  const reader = new FileReader()
  reader.onload = (e) => {
    try {
      if (!e.target?.result) return
      const data = JSON.parse(e.target.result as string)
      console.log('Parsed JSON:', data)
    } catch (err) {
      console.error('Invalid JSON:', err)
    }
  }
  reader.readAsText(file)
})

async function processDataWithElement() {
  const obj = JSON.parse(current.value)
  const element = elementToBeProcessed.value
  deepLoop_ApiStyle(obj, element)
}

function deepLoop_dataOnlyStyle(obj: any, headers:any , values:any , path = []) {
  if (typeof obj === 'object' && obj !== null) {
    for (const key in obj) {
      const value = obj[key]
      const currentPath = [...path, key] // track nesting

      if (typeof value !== 'object' || value !== null) {
        console.log('Key path:', currentPath.join('.')) // full path
        console.log('Value:', value)
      }

      deepLoop_dataOnlyStyle(value, currentPath) // recurse deeper
    }
  }
}

function deepLoop_ApiStyle(obj: any, element: string) {
  const json = obj[element]
  const fields = Object.keys(json[0])
  const replacer = function (key, value) {
    return value === null ? '' : value
  }
  let csv = json.map(function (row) {
    return fields
      .map(function (fieldName) {
        return JSON.stringify(row[fieldName], replacer)
      })
      .join(',')
  })
  csv.unshift(fields.join(',')) // add header column
  csv = csv.join('\r\n')
  console.log(csv)
}
onMounted(() => {
  const input = document.getElementById('fileInput') as HTMLInputElement | null
  const fileNameDisplay = document.getElementById('fileName')

  if (!input) return

  input.addEventListener('change', (event) => {
    const target = event.currentTarget as HTMLInputElement
    if (!target.files?.length) return

    const file = target.files[0]
    if (!fileNameDisplay) return
    fileNameDisplay.textContent = `Selected: ${file.name}`

    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const text = e.target?.result as string
        const data = JSON.parse(text)
        console.log('Parsed JSON:', data)
      } catch (err) {
        console.error('Invalid JSON:', err)
      }
    }
    reader.readAsText(file)
  })
})
</script>

<template>
  <div>
    <input type="file" id="fileInput" accept=".json" class="hidden" />
    <label
      for="fileInput"
      class="cursor-pointer border border-white p-2 rounded text-white hover:bg-white hover:text-black inline-block mb-4"
    >
      Click here to upload file
    </label>
    <p id="fileName" class="text-sm text-gray-400"></p>
    <div class="split-2">
      <div>
        <h2>API Style:</h2>
        <div class="scroll-h">
          <pre><code>
{
  "count": 2,
  "items": [
    { "igname": "wolf", "enemyHealth": 30, "enemyAttack": 20, "attackSpeed": 1.2 },
    { "igname": "two wolves", "enemyHealth": 60, "enemyAttack": 40, "attackSpeed": 1.2 }
  ]
}
        </code></pre>
        </div>
      </div>
      <div>
        <h2>Data-Only Style:</h2>
        <div class="scroll-h">
          <pre><code>
{
  "wolf": { "igname": "wolf", "enemyHealth": 30, "enemyAttack": 20, "attackSpeed": 1.2 },
  "2wolves":  { "igname": "two wolves", "enemyHealth": 60, "enemyAttack": 40, "attackSpeed": 1.2 }
}
        </code></pre>
        </div>
      </div>
    </div>
    <br />
    <div class="split-2">
      <div>
        <p>Enter element to be extracted (case sensitive):</p>
        <input
          class="!mb-4 block w-full"
          v-model="elementToBeProcessed"
          placeholder="Example: 'Items'"
        />
        <button @click="processDataWithElement" class="block">Process Json</button>
      </div>
      <div>
        <button @click="processData">Process Json</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.split-2 {
  display: flex;
  gap: 20px;
  max-width: 100%; /* don’t spill out of parent */
  overflow-x: hidden;
}

.split-2 > div {
  flex: 1;
  max-width: 100%; /* don’t spill out of parent */
  min-width: 0;
}

.scroll-h {
  overflow-x: auto;
  border: 1px solid rgb(77, 77, 77);
  background-color: rgb(51, 51, 51);
}
pre {
  padding: 10px;
}
</style>
