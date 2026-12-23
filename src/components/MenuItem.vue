<template>
  <div class="item" :data-testid="item.title">
    <div class="title">
      {{ item.title }}<span v-if="quantity > 0">&nbsp;{{ item.price }} руб</span>
    </div>

    <button v-if="quantity == 0" class="price-button" @click="addItemToCart">
      {{ item.price }} руб
    </button>

    <div v-else class="quantity-wrapper">
      <button class="qty-minus" @click="removeItemFromCart">-</button>
      <span class="qty-value">{{ quantity }}</span>
      <button class="qty-plus" @click="addItemToCart">+</button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { CartItem } from '@/helpers/common'
import { useItemsStore } from '@/stores/items'

const props = defineProps({
  item: Object
})

const { cartList } = storeToRefs(useItemsStore())

function addItemToCart () {
  const found = cartList.value.find(i => i.title === props.item.title)
  if (found) found.quantity++
  else cartList.value.push(new CartItem(props.item))
}

function removeItemFromCart () {
  const pos = cartList.value.findIndex(i => i.title === props.item.title)
  if (pos < 0) return
  cartList.value[pos].quantity--
  if (cartList.value[pos].quantity === 0) cartList.value.splice(pos, 1)
}

const quantity = computed(() => {
  const found = cartList.value.find(i => i.title === props.item.title)
  return found ? found.quantity : 0
})
</script>

<style scoped>
.item {
  display: inline-block;
  width: 220px;
  margin: 8px;
  padding: 12px;
  border: 1px solid gray;
  border-radius: 12px;
}
button {
  padding: 8px 16px;
  margin: 4px;
}
</style>