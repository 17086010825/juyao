<!--
 * @Description: 查看新房业务记录
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-18 09:36:43
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-12-19 10:52:35
-->
<script setup lang="ts">
import NewHouseRecord from '@/views/customer/source/newHouse/index.vue'
import { isLoading as loading } from '@/utils/http'
import { useNewHouseRecordDialogStore } from '@/views/customer/source/newHouse/store/useNewHouseRecordDialogStore'

const { closeNewHouseRecordDialog } = useNewHouseRecordDialogStore()

const emits = defineEmits(['close'])
</script>

<template>
  <div v-loading="loading" class="new-house-record-dialog">
    <el-dialog
      :model-value="true"
      draggable
      :fullscreen="true"
      width="460px"
      title="新房业务记录"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="closeNewHouseRecordDialog"
    >
      <NewHouseRecord :is-from-detail="true" @close="emits('close')" />
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
.new-house-record-dialog {
  :deep(.el-dialog__body) {
    padding-top: 0;
    padding-bottom: 0;
  }
}
</style>
