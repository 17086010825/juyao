<template>
  <div>
    <TitleBar>
      <template #title>主材预算单历史</template>
      <template />
    </TitleBar>
    <div v-for="item in list" :key="item.id">
      <MainHistoryItem :item="item" />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { decorationMainBudgetingGetHistoryShowPage } from '@/api/renovation'
import MainHistoryItem from '@/views/material/components/dialog/MainHistoryItem.vue'
import useMaterialStore from '@/views/material/store'
const {
  globalData: { dealId, type, dealCode },
} = useMaterialStore()

const state = reactive({
  list: [],
})
const list = toRef(state, 'list')
const getList = () => {
  decorationMainBudgetingGetHistoryShowPage({
    dealCode,
    dealId,
    type,
    current: 1,
    size: 20000,
  }).then((res) => {
    if (res.code === 200) {
      list.value = res.data.records || []
      if (!state.list.length) {
        state.list = [{}]
      }
    }
  })
}
getList()
</script>

<style scoped lang="scss"></style>
