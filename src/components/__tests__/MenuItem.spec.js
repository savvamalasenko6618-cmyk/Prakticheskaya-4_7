import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import MenuItemVue from '../MenuItem.vue'
import { MenuItem } from '@/helpers/common'

describe('Компонент MenuItem', () => {
  let wrapper

  // перед каждым тестом: пустая корзина и новая карточка
  beforeEach(() => {
    setActivePinia(createPinia())
    wrapper = mount(MenuItemVue, {
      props: { item: new MenuItem('test', 100) }
    })
  })

  it('Содержит название блюда', () => {
    expect(wrapper.text()).toContain('test')
  })

  it('При клике на кнопку цена переезжает в название', async () => {
    expect(wrapper.find('.title').text()).not.toContain('100')

    await wrapper.find('.price-button').trigger('click')

    expect(wrapper.find('.title').text()).toContain('100')
  })

  it('Появляется счётчик, кнопка + увеличивает его до 2', async () => {
    await wrapper.find('.price-button').trigger('click')

    expect(wrapper.find('.qty-value').exists()).toBe(true)
    expect(wrapper.find('.qty-minus').exists()).toBe(true)

    await wrapper.find('.qty-plus').trigger('click')

    expect(wrapper.find('.qty-value').text()).toEqual('2')
  })

  it('Кнопка - убирает последнее блюдо из корзины', async () => {
    await wrapper.find('.price-button').trigger('click')
    await wrapper.find('.qty-minus').trigger('click')

    expect(wrapper.find('.price-button').exists()).toBe(true)
    expect(wrapper.find('.qty-value').exists()).toBe(false)
  })

  // запланированный тест, он не выполняется
  it.todo('Проверка событий компонента')
})