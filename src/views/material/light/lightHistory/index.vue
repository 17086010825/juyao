<template>
  <div>
    <TitleBar>
      <template #title>轻辅预算单历史</template>
      <template />
    </TitleBar>
    <div v-for="item in list" :key="item.id">
      <LightHistoryItem :item="item" class="hz-mb40" />
    </div>
  </div>
</template>

<script setup lang="ts">
import LightHistoryItem from '@/views/material/components/dialog/LightHistoryItem.vue'
import { decorationOtherBudgetingGetHistoryShowPage } from '@/api/renovation'
import useMaterialStore from '@/views/material/store'
const {
  globalData: { dealCode, type, dealId },
} = useMaterialStore()

const data = reactive({
  list: [],
})
const list = toRef(data, 'list')
function onCreated() {
  getList()
}
onCreated()

function getList() {
  console.log()
  decorationOtherBudgetingGetHistoryShowPage({
    dealCode,
    dealId,
    type,
    current: 1,
    size: 20000,
  }).then((res) => {
    if (res.code === 200) {
      data.list = res.data.records || []
      if (!data.list.length) {
        data.list = [{}]
      }
    }
  })
}
</script>

<style scoped></style>
