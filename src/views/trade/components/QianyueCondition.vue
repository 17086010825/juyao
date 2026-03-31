<!--
 * @Description:  查看签约情况
 * @Version: 1.0
 * @Author: wudongyu
 * @Date: 2023-04-18 10:53:20
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-20 16:55:01
-->

<script setup lang="ts">
import { viewSigningStatus } from '@/api/trade/Contracts'
import { StatusList } from '@/views/trade/secondHandHouseTrade/new/hook/useQianyueCondition'
const props = defineProps({
  row: {
    type: Object,
    default() {
      return {}
    },
  },
})
const emits = defineEmits(['close', 'complete'])
const formData = reactive([])

function onClose() {
  emits('close')
}

async function init() {
  try {
    const res = await viewSigningStatus(props.row)
    Object.assign(formData, res.data)
  } catch (error) {
    emits('close')
  }
}

init()
</script>
<template>
  <div>
    <el-dialog
      width="900px"
      title="查看签约情况"
      :model-value="true"
      :before-close="onClose"
    >
      <div>甲方签约情况</div>
      <StatusList
        :statusList="formData.filter((e) => e.personnelTypeName === '甲方')"
      />
      <div>乙方签约情况</div>
      <StatusList
        :statusList="formData.filter((e) => e.personnelTypeName === '乙方')"
      />
    </el-dialog>
  </div>
</template>

<style scoped></style>
