<script setup>
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import MenuItem from '@/components/MenuItem.vue'
import { useItemsStore } from '@/stores/items'
import { calcItog } from '@/helpers/common'

const store = useItemsStore()
const { itemList, cartList } = storeToRefs(store)
const itog = computed(() => calcItog(cartList.value))

store.getItems().catch(error => console.error(error))
</script>

<template>
  <MenuItem v-for="item in itemList" :key="item.title" :item="item" />
  <div v-if="cartList.length > 0" class="cart">
  Итого: {{ itog }}
</div>
</template>