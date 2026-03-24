<template>
  <div class="bg-white rounded-lg shadow">
    <div class="p-6 border-b border-gray-200">
      <h2 class="text-lg font-semibold text-gray-900">Email Canvas</h2>
    </div>

    <div class="p-6">
      <div class="email-preview max-w-xl mx-auto border-2 border-gray-200 rounded-lg overflow-hidden">
        <!-- Draggable Container -->
        <Draggable 
          v-model="localBlocks"
          item-key="id"
          class="p-6 space-y-4 min-h-96"
          animation="200"
          @change="emitUpdate"
        >
          <template #item="{ element, index }">
            <EmailBlock
              :block="element"
              :index="index"
              :is-selected="selectedBlockId === element.id"
              @select="$emit('select-block', element.id)"
              @update="updateBlock(index, $event)"
              @delete="$emit('delete-block', element.id)"
            />
          </template>
        </Draggable>
      </div>

      <!-- Info Text -->
      <p v-if="localBlocks.length === 0" class="text-center text-gray-500 mt-4">
        Drag blocks from the library to start building
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { VueDraggable } from 'vue-draggable-plus'
import EmailBlock from './EmailBlock.vue'

const Draggable = VueDraggable

const props = defineProps({
  blocks: {
    type: Array,
    required: true
  },
  selectedBlockId: {
    type: [Number, null],
    default: null
  }
})

const emit = defineEmits(['update-blocks', 'select-block', 'delete-block'])

const localBlocks = ref([...props.blocks])

watch(() => props.blocks, (newBlocks) => {
  localBlocks.value = [...newBlocks]
}, { deep: true })

function updateBlock(index, updatedBlock) {
  localBlocks.value[index] = { ...localBlocks.value[index], ...updatedBlock }
  emitUpdate()
}

function emitUpdate() {
  emit('update-blocks', localBlocks.value)
}
</script>
