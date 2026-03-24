<template>
  <div class="bg-white rounded-lg shadow">
    <div class="p-6 border-b border-gray-200">
      <h2 class="text-lg font-semibold text-gray-900 mb-4">Add Blocks</h2>
      <div class="space-y-2">
        <button
          v-for="blockType in blockTypes"
          :key="blockType.id"
          @click="$emit('add-block', blockType.id)"
          class="w-full text-left px-4 py-3 bg-gray-50 hover:bg-blue-50 border border-gray-200 rounded-lg transition-colors flex items-center gap-3"
        >
          <span class="text-xl">{{ blockType.icon }}</span>
          <div>
            <p class="font-medium text-gray-900">{{ blockType.name }}</p>
            <p class="text-xs text-gray-500">{{ blockType.description }}</p>
          </div>
        </button>
      </div>
    </div>

    <div class="p-6 border-t border-gray-200">
      <h3 class="text-sm font-semibold text-gray-900 mb-3">Tips</h3>
      <ul class="text-sm text-gray-600 space-y-2">
        <li>✓ Drag to reorder blocks</li>
        <li>✓ Click blocks to edit content</li>
        <li>✓ Delete unwanted blocks</li>
        <li>✓ Build responsive email layouts</li>
      </ul>
    </div>
  </div>
</template>

<script setup>
defineEmits(['add-block'])

const blockTypes = [
  {
    id: 'header',
    name: 'Header',
    icon: '📝',
    description: 'Large heading text'
  },
  {
    id: 'text',
    name: 'Text',
    icon: '✍️',
    description: 'Paragraph content'
  },
  {
    id: 'button',
    name: 'Button',
    icon: '🔘',
    description: 'Call-to-action button'
  },
  {
    id: 'image',
    name: 'Image',
    icon: '🖼️',
    description: 'Image content'
  },
  {
    id: 'divider',
    name: 'Divider',
    icon: '➖',
    description: 'Separator line'
  }
]
</script>
