<template>
  <div id="app" class="min-h-screen bg-gray-50">
    <header class="bg-white shadow-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <h1 class="text-3xl font-bold text-gray-900 flex items-center gap-2">
          ✉️ Email Editor
        </h1>
        <p class="mt-2 text-gray-600">Build responsive emails with drag & drop</p>
      </div>
    </header>

    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <!-- Block Library Sidebar -->
        <div class="lg:col-span-1">
          <BlockLibrary @add-block="addBlock" />
        </div>

        <!-- Email Editor Canvas -->
        <div class="lg:col-span-3">
          <EmailEditor 
            :blocks="blocks" 
            @update-blocks="blocks = $event"
            @select-block="selectedBlockId = $event"
            @delete-block="deleteBlock"
            :selected-block-id="selectedBlockId"
          />
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import EmailEditor from './components/EmailEditor.vue'
import BlockLibrary from './components/BlockLibrary.vue'

const blocks = ref([
  {
    id: 1,
    type: 'header',
    content: 'Welcome to Newsletter',
    settings: { fontSize: 'lg', alignment: 'center', color: '#000000' }
  },
  {
    id: 2,
    type: 'text',
    content: 'This is a sample email template. Click on blocks to edit them!',
    settings: { fontSize: 'base', alignment: 'left' }
  }
])

const selectedBlockId = ref(null)
let blockIdCounter = 3

function addBlock(type) {
  const newBlock = {
    id: blockIdCounter++,
    type,
    content: getDefaultContent(type),
    settings: getDefaultSettings(type)
  }
  blocks.value.push(newBlock)
}

function deleteBlock(id) {
  blocks.value = blocks.value.filter(block => block.id !== id)
  if (selectedBlockId.value === id) {
    selectedBlockId.value = null
  }
}

function getDefaultContent(type) {
  const defaults = {
    header: 'Your Heading Here',
    text: 'Type your text here...',
    button: 'Click Me',
    divider: '',
    image: 'https://via.placeholder.com/600x300?text=Image+Block'
  }
  return defaults[type] || ''
}

function getDefaultSettings(type) {
  return {
    fontSize: 'base',
    alignment: 'left',
    color: '#000000'
  }
}
</script>
