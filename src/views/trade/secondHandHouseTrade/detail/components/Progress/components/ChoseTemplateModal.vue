<!--
 * @Author: bowen
 * @Date: 2023-02-10 18:11:27
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-27 13:59:00
 * @Description: 选择模板
-->
<script setup lang="ts">
import * as api from '@/api/trade/secondHand/detail/progress'

import CreateProcessNodeModalVue from './CreateProcessNodeModal.vue'

import { useInfoStore } from '@/views/trade/secondHandHouseTrade/detail/store/useInfoStore'

const infoStore = useInfoStore()
const props = defineProps({
  visible: Boolean,
})
const emits = defineEmits(['close', 'complete'])

const templateList = ref([])

const CreateProcessNodeModal = reactive({
  visible: false,
  templateId: '',
})

const handleCreateProcessNodeModalComplete = () => {
  CreateProcessNodeModal.visible = false
  emits('complete')
  emits('close')
}

watch(
  () => props.visible,
  async (visible) => {
    if (visible) {
      const res = await api.getTemplate({
        dealType: infoStore.primaryInfo.dealType,
      })
      templateList.value = res.data
    }
  },
)
</script>

<template>
  <el-dialog
    :model-value="visible"
    title="选择交易流程模板"
    width="300px"
    @close="emits('close')"
  >
    <div class="jy-flex-col jy-align-center">
      <el-link
        v-for="item in templateList"
        :key="item.id"
        type="primary"
        @click="
          () => {
            CreateProcessNodeModal.visible = true
            CreateProcessNodeModal.templateId = item.id
          }
        "
      >
        {{ item.flowName }}
      </el-link>
    </div>
  </el-dialog>
  <CreateProcessNodeModalVue
    :visible="CreateProcessNodeModal.visible"
    :templateId="CreateProcessNodeModal.templateId"
    @close="CreateProcessNodeModal.visible = false"
    @complete="handleCreateProcessNodeModalComplete"
  />
</template>

<style lang="scss" scoped>
:deep(.el-link) {
  margin-bottom: 12px;
}
</style>
