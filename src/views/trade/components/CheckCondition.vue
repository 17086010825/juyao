<!--
 * @Description:  查看审核情况
 * @Version: 1.0
 * @Author: wudongyu
 * @Date: 2023-04-18 10:53:20
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-20 15:20:34
-->

<script setup lang="ts">
import { viewAuditStatus, viewSigningStatus } from '@/api/trade/Contracts'
import { StatusList } from '@/views/trade/secondHandHouseTrade/new/hook/useCheckStatus'
const props = defineProps({
  row: {
    type: Object,
    default() {
      return {}
    },
  },
})
const emits = defineEmits(['close', 'complete'])
const formData = ref([])

function onClose() {
  emits('close')
}

async function init() {
  const res = await viewAuditStatus(props.row)
  formData.value = res.data || []
}

init()
</script>
<template>
  <div>
    <el-dialog
      center
      width="900"
      title="查看审核情况"
      :model-value="true"
      :before-close="onClose"
    >
      <!-- {{ formData }} -->
      <StatusList :statusList="formData" />
    </el-dialog>
  </div>
</template>

<style scoped></style>
