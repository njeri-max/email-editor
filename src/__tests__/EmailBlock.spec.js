import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import EmailBlock from '../components/EmailBlock.vue'

describe('EmailBlock.vue', () => {
  it('renders block with correct type', () => {
    const block = {
      id: 1,
      type: 'header',
      content: 'Test Header',
      settings: {}
    }

    const wrapper = mount(EmailBlock, {
      props: {
        block,
        index: 0,
        isSelected: false
      }
    })

    expect(wrapper.text()).toContain('Test Header')
  })

  it('emits select event when clicked', async () => {
    const block = {
      id: 1,
      type: 'text',
      content: 'Test',
      settings: {}
    }

    const wrapper = mount(EmailBlock, {
      props: {
        block,
        index: 0,
        isSelected: false
      }
    })

    await wrapper.trigger('click')
    expect(wrapper.emitted('select')).toBeTruthy()
  })

  it('applies selected styling when isSelected is true', () => {
    const block = {
      id: 1,
      type: 'text',
      content: 'Test',
      settings: {}
    }

    const wrapper = mount(EmailBlock, {
      props: {
        block,
        index: 0,
        isSelected: true
      }
    })

    expect(wrapper.find('.email-block-wrapper').classes()).toContain('block-selected')
  })

  it('emits delete event when delete button is clicked', async () => {
    const block = {
      id: 1,
      type: 'text',
      content: 'Test',
      settings: {}
    }

    const wrapper = mount(EmailBlock, {
      props: {
        block,
        index: 0,
        isSelected: false
      }
    })

    await wrapper.find('button').trigger('click')
    expect(wrapper.emitted('delete')).toBeTruthy()
  })
})
