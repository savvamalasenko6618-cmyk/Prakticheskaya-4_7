import { describe, expect, test } from 'vitest'
import { calcItog } from '../common.js'

const item100_1 = { title: 'test', price: 100, quantity: 1 }
const item50_2 = { title: 'test', price: 50, quantity: 2 }

describe('Расчет итога корзины', () => {
  test('Вообще не корзина', () => {
    expect(calcItog(null)).toBe(0)
  })

  test('Пустая корзина', () => {
    expect(calcItog([])).toBe(0)
  })

  test('В корзине одно блюдо в одном экземпляре', () => {
    expect(calcItog([item100_1])).toBe(100)
  })

  test('В корзине одно блюдо в двух экземплярах', () => {
    expect(calcItog([item50_2])).toBe(100)
  })

  test('В корзине два блюда', () => {
    expect(calcItog([item100_1, item50_2])).toBe(200)
  })
})