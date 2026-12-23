import { describe, expect, test, vi, beforeEach } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useItemsStore, API_URL } from '../items'
import { MenuItem } from '@/helpers/common'

// заглушка вместо настоящего fetch
const mockFetch = vi.fn()
vi.stubGlobal('fetch', mockFetch)

describe('Тестирование АПИ', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    mockFetch.mockReset()
  })

  test('Успешное получение списка блюд', async () => {
    const mockItems = [new MenuItem('test', 10)]
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockItems)
    })

    const items = await useItemsStore().getItems()

    expect(items).toEqual(mockItems)
    expect(mockFetch).toHaveBeenCalledWith(API_URL)
  })

  test('Ошибка при получении списка блюд', async () => {
    mockFetch.mockResolvedValueOnce({ ok: false })

    await expect(useItemsStore().getItems())
      .rejects.toThrow('Ошибка при получении списка блюд')
  })

  test('Повторный вызов не делает новый запрос', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve([new MenuItem('test', 10)])
    })
    const store = useItemsStore()

    await store.getItems()
    await store.getItems()

    expect(mockFetch).toHaveBeenCalledTimes(1)
  })
})