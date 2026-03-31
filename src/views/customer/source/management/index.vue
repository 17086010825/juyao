<!--
 * @Description: 客源管理
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-10-31 11:16:56
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-16 16:28:32
-->
<script setup lang="ts">
import TabAll from '@/views/customer/source/management/component/TabAll.vue'
import TabSecond from '@/views/customer/source/management/component/TabSecond.vue'
import TabNew from '@/views/customer/source/management/component/TabNew.vue'
import TabRent from '@/views/customer/source/management/component/TabRent.vue'
import TabFinancial from '@/views/customer/source/management/component/TabFinancial.vue'
import TabTraded from '@/views/customer/source/management/component/TabTraded.vue'
import TabFitment from '@/views/customer/source/management/component/TabFitment.vue'
import TabInvalid from '@/views/customer/source/management/component/TabInvalid.vue'
import TabTao from '@/views/customer/source/management/component/TabTao.vue'
import CustomerDialog from '@/views/customer/source/management/dialog/CustomerDialog.vue'
import useDialog from '@/hook/useDialog'
import useTabContent from '@/views/customer/source/management/hook/useTabContent'

const emits = defineEmits(['close', 'submit'])
const { activeTab, handleTabClick } = useTabContent()
const { dialog, openDialog, closeDialog } = useDialog()
const tabAllRef = ref(null)
const tabSecondRef = ref(null)
const tabNewRef = ref(null)
const tabRentRef = ref(null)
const tabFinancialRef = ref(null)
const tabTradedRef = ref(null)
const tabFitmentRef = ref(null)
const tabInvalidRef = ref(null)
const tabTaoRef = ref(null)

const handleDialogSubmit = () => {
  closeDialog('customerDialog')
  const refMap = {
    TabAll: tabAllRef,
    TabSecond: tabSecondRef,
    TabNew: tabNewRef,
    TabRent: tabRentRef,
    TabFinancial: tabFinancialRef,
    TabTraded: tabTradedRef,
    TabFitment: tabFitmentRef,
    TabInvalid: tabInvalidRef,
    TabTao: tabTaoRef,
  }
  refMap[activeTab.value].value.refresh()
}
</script>

<template>
  <div class="customer-container">
    <div class="header">
      <el-tabs v-model="activeTab" type="card" @tab-click="handleTabClick">
        <el-tab-pane label="全部" name="TabAll" />
        <el-tab-pane label="买二手" name="TabSecond" />
        <el-tab-pane label="买新房" name="TabNew" />
        <el-tab-pane label="租房" name="TabRent" />
        <el-tab-pane label="金融" name="TabFinancial" />
        <!-- <el-tab-pane label="装修" name="TabFitment" /> -->
        <el-tab-pane label="已成交" name="TabTraded" />
        <el-tab-pane label="无效池" name="TabInvalid" />
        <el-tab-pane label="淘宝池" name="TabTao" />
      </el-tabs>
      <el-button
        v-auth="[`guestInfos:save`]"
        class="add-btn"
        type="primary"
        @click="openDialog('customerDialog')"
        >新增客源</el-button
      >
    </div>

    <!-- 全部Tab -->
    <TabAll v-if="activeTab === 'TabAll'" ref="tabAllRef" />

    <!-- 买二手Tab -->
    <TabSecond v-if="activeTab === 'TabSecond'" ref="tabSecondRef" />

    <!-- 买新房Tab -->
    <TabNew v-if="activeTab === 'TabNew'" ref="tabNewRef" />

    <!-- 租房 -->
    <TabRent v-if="activeTab === 'TabRent'" ref="tabRentRef" />

    <!-- 金融 -->
    <TabFinancial v-if="activeTab === 'TabFinancial'" ref="tabFinancialRef" />

    <!-- 已成交 -->
    <TabTraded v-if="activeTab === 'TabTraded'" ref="tabTradedRef" />

    <!-- 装修 -->
    <!-- <TabFitment v-if="activeTab === 'TabFitment'" ref="tabFitmentRef" /> -->

    <!-- 无效池 -->
    <TabInvalid v-if="activeTab === 'TabInvalid'" ref="tabInvalidRef" />

    <!-- 淘宝池 -->
    <TabTao v-if="activeTab === 'TabTao'" ref="tabTaoRef" />

    <!-- 新增&编辑客源信息 -->
    <CustomerDialog
      v-if="dialog['customerDialog']"
      type="add-customer"
      @close="closeDialog('customerDialog')"
      @submit="handleDialogSubmit"
    />
  </div>
</template>

<style lang="scss" scoped>
.customer-container {
  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
}
</style>
