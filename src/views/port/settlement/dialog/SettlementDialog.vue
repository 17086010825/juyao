<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-16 15:18:49
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-09-19 09:06:43
 * @FilePath: \juyao-platform\src\views\port\settlement\dialog\SettlementDialog.vue
 * @Description: 结算统计详情
-->
<script lang="ts" setup>
import { portBillQueryById } from '@/api/port'
const props = defineProps({
  viewObj: {
    type: Object,
    default: () => {
      return {}
    },
  },
})
const emit = defineEmits(['oCancel'])
const state = reactive({
  viewTableLoading: false,
  viewVisible: true,
})
const onCancel = () => {
  emit('oCancel')
}
</script>
<template>
  <el-dialog v-model="state.viewVisible" title="详情" width="1000px" :before-close="onCancel">
    <div class="data-view">
      <div>供应商:{{ viewObj.portSupplierName }}</div>
      <div>上月余额:{{ viewObj.lastMonthBalance ? viewObj.lastMonthBalance : 0.0 }}元</div>
      <div>本月续费:{{ viewObj.thiaMonthRenewal ? viewObj.thiaMonthRenewal : 0.0 }}元</div>
      <div>本月消耗:{{ viewObj.thisMonthConsume ? viewObj.thisMonthConsume : 0.0 }}元</div>
      <div>本月余额:{{ viewObj.thisMonthBalance ? viewObj.thisMonthBalance : 0.0 }}元</div>
    </div>
    <el-table v-loading="state.viewTableLoading" :data="viewObj.details">
      <el-table-column type="index" label="序号" width="100" />
      <el-table-column prop="portName" label="端口名称" min-width="200" />
      <el-table-column prop="portCode" label="端口代码" min-width="130" />
      <el-table-column label="单价(元)" align="right" min-width="140">
        <template #default="scope">
          {{ scope.row.portAmount ? scope.row.portAmount : 0.0 }}
        </template>
      </el-table-column>
      <el-table-column prop="consumeNumber" label="本月消耗" min-width="130" />
      <el-table-column label="消耗金额(元)" align="right" min-width="150">
        <template #default="scope">
          {{ scope.row.consumeAmount ? scope.row.consumeAmount : 0.0 }}
        </template>
      </el-table-column>
    </el-table>
    <template #footer>
      <el-button @click="onCancel">关 闭</el-button>
    </template>
  </el-dialog>
</template>
<style lang="scss" scoped>
.data-view {
  display: flex;
  align-items: center;
  margin-bottom: 10px;
  margin-top: 10px;
  div {
    line-height: 22px;
    font-size: 14px;
    color: #333;
    margin-right: 20px;
  }
}
</style>
