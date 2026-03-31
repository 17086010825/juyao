<!--
 * @Author: bowen
 * @Date: 2023-02-22 15:31:53
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-26 15:50:12
 * @Description: 申请垫用modal
-->
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import * as api from '@/api/trade/newHouse/detail/index'
import { BusinessProjectSheetsList } from '@/api/trade/newHouse/detail/incomeAndExpenditure/businessProject'

import { useInfoStore } from '@/views/trade/newHouseTrade/detail/store/useInfoStore'

const infoStore = useInfoStore()

const props = defineProps({
  visible: Boolean,
})
const emits = defineEmits(['close', 'refresh'])

const submitLoading = ref(false)
const list = ref([])
const selectedIds = ref([])

const allAmount = ref(0)

const handleSelectionChange = (e) => {
  allAmount.value =
    (e.map((i) => i.totalAmount).reduce((a, b) => a + b) *
      infoStore.primaryInfo.advancePaymentRate) /
    100

  selectedIds.value = e.map((i) => i.id)
}

const handleSubmit = async () => {
  submitLoading.value = true
  try {
    await api.advanceCheck({
      dealId: infoStore.primaryId,
      ids: selectedIds.value,
    })
    ElMessage.success('申请垫佣成功!')
    emits('close')
    emits('refresh')
  } catch (error) {
  } finally {
    submitLoading.value = false
  }
}

watch(
  () => props.visible,
  async (visible) => {
    if (visible) {
      infoStore.getInfo()
      const res = await BusinessProjectSheetsList({
        dealId: infoStore.primaryId,
      })
      list.value = res.data
    }
  },
)
</script>

<template>
  <el-dialog :model-value="visible" title="提示">
    <div>
      <div class="jy-align-center">请选择要申请垫佣的业务项目单</div>
    </div>
    <el-table :data="list" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" />
      <el-table-column prop="voucherCode" label="业务项目单据号" />
      <el-table-column prop="makerDate" label="业务项目单创建时间" />
      <el-table-column prop="totalAmount" label="门店佣金(元)" />
    </el-table>
    <div class="jy-justify-end">申请通过后将会扣除垫佣费:{{ allAmount }}元</div>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="emits('close')">取 消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="handleSubmit"
          >申请垫佣</el-button
        >
      </div>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped>
.iconify-question {
  color: #ff9800;
  font-size: 1rem;
  position: relative;
  top: -8px;
  left: 2px;
}
.iconify-warn {
  color: #ff9800;
  font-size: 1.5rem;
}
</style>
