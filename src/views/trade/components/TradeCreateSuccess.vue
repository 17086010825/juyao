<!--
 * @Description: 创建交易成功弹窗
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-06 14:16:18
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-10 09:20:33
-->
<script setup lang="ts">
import ContractInfoModal from '@/views/trade/components/ContractInfoModal.vue'
import useDialog from '@/hook/useDialog'
import { useJump } from '@/hook'
// import { useJump } from '@/hook'

const { dialog, openDialog, closeDialog } = useDialog()
const props = defineProps<{ row: any; pageType: DealType }>()
function seeDetail() {
  const type = props.pageType
  let path = ''
  if (type === 'secondHosueDeal') {
    path = 'tradeSecondHandHouseDetail'
  }
  if (type === 'financeDeal') {
    path = 'financeTradeDetail'
  }
  if (type === 'rentDeal') {
    path = 'rentHouseTradeDetail'
  }
  if (type === 'limitDeal') {
    path = 'limitTimeTradeDetail'
  }
  useJump().jumpQuery(path, { id: props.row.id })
}
function createContract() {
  openDialog('new')
}
</script>
<template>
  <div>
    <el-dialog
      title="创建成功"
      width="400"
      :model-value="true"
      :show-close="false"
      :before-close="() => seeDetail()"
    >
      <div>交易已创建成功，交易编号：{{ props.row.dealCode }}</div>
      <footer class="flex justify-end mt-20px">
        <el-button @click="seeDetail">查看交易详情</el-button>
        <el-button type="primary" @click="createContract">新增合同</el-button>
      </footer>
      <ContractInfoModal
        v-if="dialog['new']"
        @close="closeDialog('new')"
        title="新增合同"
        :id="props.row.id"
        :visible="true"
        type="add"
      />
    </el-dialog>
  </div>
</template>
