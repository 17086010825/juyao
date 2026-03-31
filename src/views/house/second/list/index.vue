<!--
 * @Description: 房源列表
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-10-31 11:16:56
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-09 10:32:29
-->
<script lang="ts" setup>
import useSecondList from '@/views/house/second/list/hook/useSecondList'
import TabAll from '@/views/house/second/list/components/TabAll.vue'
import TabEnable from '@/views/house/second/list/components/TabEnable.vue'
import TabTao from '@/views/house/second/list/components/TabTao.vue'
import TabInvalid from '@/views/house/second/list/components/TabInvalid.vue'
import TabMap from '@/views/house/second/list/components/TabMap.vue'
import SecondHouseTipDialog from '@/views/house/second/list/dialog/SecondHouseTipDialog.vue'
import SelectSecondHousePurposeDialog from '@/views/house/second/list/dialog/SelectSecondHousePurposeDialog.vue'
import SecondHouseDialog from '@/views/house/second/list/dialog/SecondHouseDialog.vue'

const tabAllRef = ref(null)
const TabEnableRef = ref(null)
const TabTaoRef = ref(null)
const TabInvalidRef = ref(null)
const TabMapRef = ref(null)
const {
  activeTab,
  dialog,
  closeDialog,
  handleTabClick,
  handleAddHouseBeforeValidate,
  initEnums,
  handleCheckedHousePurpose,
} = useSecondList()

const handleDialogSubmit = () => {
  closeDialog('SecondHouseDialog')
  const refMap = {
    TabAll: tabAllRef,
  }
  refMap[activeTab.value].value.refresh()
}

const init = () => {
  initEnums()
}

init()
</script>
<template>
  <div class="second-house-container">
    <div class="header">
      <el-tabs v-model="activeTab" type="card" @tab-click="handleTabClick">
        <el-tab-pane label="全部" name="TabAll" />
        <el-tab-pane label="有效房源" name="TabEnable" />
        <el-tab-pane label="淘宝池" name="TabTao" />
        <el-tab-pane label="无效池" name="TabInvalid" />
        <el-tab-pane label="地图找房" name="TabMap" />
      </el-tabs>
      <el-button v-auth="[`houseSecondInfo:addFrontVerify`]" class="add-btn" type="primary"
        @click="handleAddHouseBeforeValidate">新增房源</el-button>
    </div>
    <!-- 全部Tab -->
    <TabAll v-if="activeTab === 'TabAll'" ref="tabAllRef" />

    <!-- 有效房源Tab -->
    <TabEnable v-if="activeTab === 'TabEnable'" ref="TabEnableRef" />

    <!-- 淘宝池Tab -->
    <TabTao v-if="activeTab === 'TabTao'" ref="TabTaoRef" />

    <!-- 无效池Tab -->
    <TabInvalid v-if="activeTab === 'TabInvalid'" ref="TabInvalidRef" />

    <!-- 地图找房Tab -->
    <TabMap v-if="activeTab === 'TabMap'" ref="TabMapRef" />

    <!-- 新增房源限制新增提示框 -->
    <SecondHouseTipDialog v-if="dialog[`SecondHouseTipDialog`]" :msg="dialog.row.msg"
      @close="closeDialog('SecondHouseTipDialog')" />

    <!-- 新增房源选择用途 -->
    <SelectSecondHousePurposeDialog v-if="dialog[`SelectSecondHousePurposeDialog`]" :enums="dialog.row.enums"
      @close="closeDialog('SelectSecondHousePurposeDialog')" @checked="handleCheckedHousePurpose" />

    <!-- 新增&&编辑 房源 -->
    <SecondHouseDialog v-if="dialog[`SecondHouseDialog`]" :type="dialog.row.type" :purpose="dialog.row.purpose"
      @close="closeDialog('SecondHouseDialog')" @submit="handleDialogSubmit" />
  </div>
</template>
<style lang="scss" scoped>
.second-house-container {
  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
}
</style>
