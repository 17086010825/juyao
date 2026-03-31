<!--
 * @Description: 租赁房源列表
 * @Date: 2023-02-21 14:21:11
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-20 10:38:00
 * @FilePath: \juyao-business\src\views\house\rent\list\index.vue
-->
<script lang="ts" setup>
import useRentList from '@/views/house/rent/list/hook/useRentList'
import TabAll from '@/views/house/rent/list/components/TabAll.vue'
import TabEnable from '@/views/house/rent/list/components/TabEnable.vue'
import TabTao from '@/views/house/rent/list/components/TabTao.vue'
import TabInvalid from '@/views/house/rent/list/components/TabInvalid.vue'
import TabMap from '@/views/house/rent/list/components/TabMap.vue'
import RentHouseTipDialog from '@/views/house/rent/list/dialog/RentHouseTipDialog.vue'
import SelectRentHousePurposeDialog from '@/views/house/rent/list/dialog/SelectRentHousePurposeDialog.vue'
import RentHouseDialog from '@/views/house/rent/list/dialog/RentHouseDialog.vue'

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
} = useRentList()

const handleDialogSubmit = () => {
  closeDialog('RentHouseDialog')
  const refMap = {
    TabAll: tabAllRef,
    TabEnable: TabEnableRef,
    TabTao: TabTaoRef,
    TabInvalid: TabInvalidRef,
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
      <el-button
        v-auth="[`houseLeaseInfo:addFrontVerify`]"
        class="add-btn"
        type="primary"
        @click="handleAddHouseBeforeValidate"
        >新增房源</el-button
      >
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
    <RentHouseTipDialog
      v-if="dialog[`RentHouseTipDialog`]"
      :msg="dialog.row.msg"
      @close="closeDialog('RentHouseTipDialog')"
    />

    <!-- 新增房源选择用途 -->
    <SelectRentHousePurposeDialog
      v-if="dialog[`SelectRentHousePurposeDialog`]"
      :enums="dialog.row.enums"
      @close="closeDialog('SelectRentHousePurposeDialog')"
      @checked="handleCheckedHousePurpose"
    />

    <!-- 新增&&编辑 房源 -->
    <RentHouseDialog
      v-if="dialog[`RentHouseDialog`]"
      :type="dialog.row.type"
      :purpose="dialog.row.purpose"
      @close="closeDialog('RentHouseDialog')"
      @submit="handleDialogSubmit"
    />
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
