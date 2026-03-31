<!--
 * @Description: 客源详情
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-10 09:35:39
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-30 08:56:41
-->
<script setup lang="ts">
import { useDetailStore } from '@/views/customer/source/management/store/useDetailStore'
import NewHouseDetail from '@/views/customer/source/management/component/newDetail/NewHouseDetail.vue'
import SecondHouseDetail from '@/views/customer/source/management/component/secondDetail/SecondHouseDetail.vue'
import RentHouseDetail from '@/views/customer/source/management/component/rentDetail/RentHouseDetail.vue'
import FinancialDetail from '@/views/customer/source/management/component/financialDetail/FinancialDetail.vue'
import FitmentDetail from '@/views/customer/source/management/component/fitmentDetail/FitmentDetail.vue'
import CustomerDialog from '@/views/customer/source/management/dialog/CustomerDialog.vue'
import useLocation from '@/hook/useLocation'
import useDialog from '@/hook/useDialog'

const { params } = useLocation()
const { dialog, openDialog, closeDialog } = useDialog()
const {
  detailState,
  enumMap,
  initEnums,
  handleTabClick,
  getCustomerDetail,
  getCustomerInfo,
} = useDetailStore()

const model = ref['']
const handleCommand = (demandType) => {
  openDialog('customerDialog', { demandType })
}

const handleDialogSubmit = async () => {
  closeDialog('customerDialog')
  await getCustomerDetail(params.guestId)
  await getCustomerInfo(params.guestId, 0)
}
const init = async () => {
  initEnums()
  await getCustomerDetail(params.guestId)
  await getCustomerInfo(params.guestId, 0)
}
init()

// 客源did
const guestId = computed(() => {
  return params.guestId
})

// 是否是合作客详情转入的 0否1是
const isFromCooperate = computed(() => {
  return params.isFromCooperate === '1'
})
</script>

<template>
  <div class="customer-detail-container">
    <div class="header">
      <el-tabs
        v-model="detailState.activeTab"
        type="card"
        @tab-click="handleTabClick"
      >
        <el-tab-pane
          v-for="item in detailState.customerDetailList"
          :key="item.id"
          :label="item.title"
          :name="item.title"
        />
      </el-tabs>
      <el-dropdown trigger="click" @command="handleCommand($event)">
        <el-button
          v-if="!isFromCooperate"
          v-auth="[`guestInfoDetail:add`]"
          type="primary"
          >新增需求</el-button
        >
        <template #dropdown>
          <el-dropdown-menu>
            <!-- 1-买新房 2-买二手 3-租房 4-金融 5-装修 -->
            <el-dropdown-item
              v-for="item in enumMap['NeedTypeEnum']?.filter(
                (v) => v.code !== 5,
              )"
              :key="item.code"
              :command="item.code"
              >{{ item.label }}</el-dropdown-item
            >
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
    <div class="content">
      <!-- 买新房 -->
      <NewHouseDetail v-if="detailState.activeTab.indexOf('买新房') !== -1" />

      <!-- 买二手 -->
      <SecondHouseDetail
        v-if="detailState.activeTab.indexOf('买二手') !== -1"
      />

      <!-- 租房 -->
      <RentHouseDetail v-if="detailState.activeTab.indexOf('租房') !== -1" />

      <!-- 金融 -->
      <FinancialDetail v-if="detailState.activeTab.indexOf('金融') !== -1" />

      <!-- 装修 -->
      <!-- <FitmentDetail v-if="detailState.activeTab.indexOf('装修') !== -1" /> -->
    </div>

    <!-- 新增客源需求 -->
    <CustomerDialog
      v-if="dialog[`customerDialog`]"
      type="add-demand"
      :demand-type="dialog.row.demandType"
      :guest-id="guestId"
      @close="closeDialog('customerDialog')"
      @submit="handleDialogSubmit"
    />
  </div>
</template>

<style lang="scss" scoped>
.customer-detail-container {
  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
}
</style>
