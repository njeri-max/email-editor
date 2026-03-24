<template>
  <div
    class="email-block-wrapper border-2 border-gray-200 rounded p-4 cursor-pointer transition-all"
    :class="{ 'block-selected': isSelected }"
    @click="$emit('select')"
  >
    <div class="flex items-start justify-between gap-4">
      <div class="flex-1 w-full">
        <!-- Header Block -->
        <div v-if="block.type === 'header'" class="space-y-2">
          <div class="flex items-center gap-2">
            <span class="text-sm font-semibold text-gray-500">Header</span>
            <span class="drag-handle text-gray-400">⋮⋮</span>
          </div>
          <input
            v-model="editedBlock.content"
            type="text"
            class="w-full px-3 py-2 border border-gray-300 rounded text-lg font-bold focus:outline-none focus:ring-2 focus:ring-blue-500"
            @input="emitUpdate"
          />
        </div>

        <!-- Text Block -->
        <div v-else-if="block.type === 'text'" class="space-y-2">
          <div class="flex items-center gap-2">
            <span class="text-sm font-semibold text-gray-500">Text</span>
            <span class="drag-handle text-gray-400">⋮⋮</span>
          </div>
          <textarea
            v-model="editedBlock.content"
            rows="3"
            class="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            @input="emitUpdate"
          />
        </div>

        <!-- Button Block -->
        <div v-else-if="block.type === 'button'" class="space-y-2">
          <div class="flex items-center gap-2">
            <span class="text-sm font-semibold text-gray-500">Button</span>
            <span class="drag-handle text-gray-400">⋮⋮</span>
          </div>
          <input
            v-model="editedBlock.content"
            type="text"
            class="w-full px-4 py-2 bg-blue-600 text-white rounded font-medium focus:outline-none focus:ring-2 focus:ring-blue-300"
            @input="emitUpdate"
          />
        </div>

        <!-- Divider Block -->
        <div v-else-if="block.type === 'divider'" class="space-y-2">
          <div class="flex items-center gap-2">
            <span class="text-sm font-semibold text-gray-500">Divider</span>
            <span class="drag-handle text-gray-400">⋮⋮</span>
          </div>
          <div class="h-1 bg-gray-300 rounded"></div>
        </div>

        <!-- Image Block -->
        <div v-else-if="block.type === 'image'" class="space-y-2">
          <div class="flex items-center gap-2">
            <span class="text-sm font-semibold text-gray-500">Image</span>
            <span class="drag-handle text-gray-400">⋮⋮</span>
          </div>
          <input
            v-model="editedBlock.content"
            type="text"
            placeholder="Image URL"
            class="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 mb-2"
            @input="emitUpdate"
          />
          <img v-if="editedBlock.content" :src="editedBlock.content" alt="Block" class="max-w-full h-auto rounded" />
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="flex gap-2">
        <button
          @click.stop="$emit('delete')"
          class="p-2 text-red-600 hover:bg-red-50 rounded transition-colors"
          title="Delete block"
        >
          🗑️
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  block: {
    type: Object,
    required: true
  },
  index: {
    type: Number,
    required: true
  },
  isSelected: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['select', 'update', 'delete'])

const editedBlock = ref({ ...props.block })

watch(() => props.block, (newBlock) => {
  editedBlock.value = { ...newBlock }
}, { deep: true })

function emitUpdate() {
  emit('update', editedBlock.value)
}
</script>
