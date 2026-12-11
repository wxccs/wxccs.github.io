import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import ProjectMark from './ProjectMark.vue'

describe('ProjectMark', () => {
  it('renders the project logo when one is supplied', () => {
    const wrapper = mount(ProjectMark, {
      props: {
        monogram: 'TO',
        accent: ['#f472b6', '#db2777'] as const,
        logo: '/totem-logo.png',
      },
    })

    const image = wrapper.find('img')
    expect(image.exists()).toBe(true)
    expect(image.attributes('src')).toBe('/totem-logo.png')
    expect(wrapper.text()).toBe('')
  })

  it('falls back to the monogram without a logo', () => {
    const wrapper = mount(ProjectMark, {
      props: {
        monogram: 'RA',
        accent: ['#38bdf8', '#2563eb'] as const,
      },
    })

    expect(wrapper.find('img').exists()).toBe(false)
    expect(wrapper.text()).toBe('RA')
    expect(wrapper.attributes('style')).toContain('linear-gradient')
  })
})
