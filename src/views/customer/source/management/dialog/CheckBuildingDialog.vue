<!--
 * @Description: 买新房-选择楼盘
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-14 18:10:43
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-17 11:28:02
-->
<script setup lang="ts">
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance } from 'element-plus'
import type { VxeTableEvents, VxeTableInstance } from 'vxe-table'
import type * as CustomerType from '@/views/customer/source/management/types'
// import { useReportStore } from '@/views/customer/source/management/store/newDetail/useReportStore'
import useCheckBuildDialog from '@/views/customer/source/management/hook/newDetail/useCheckBuildDialog'
// import use
import { isLoading as loading } from '@/utils/http'
import { shortcuts } from '@/utils/utils'

const tableRef = ref(null)
const emits = defineEmits(['close', 'submit'])
const {
  checkBuildDialog,
  enumMap,
  initEnums,
  setMaxHeight,
  handleSearch,
  handleReset,
  getList,
  closeCheckBuildingDialog,
  handleIntervalChange,
} = useCheckBuildDialog()

const props = defineProps({
  // 允许勾选的最大数量
  max: {
    type: Number,
    default: 5,
  },
})

// TODO:需要控制勾选的数量，数量最大为5
const handleSubmit = async () => {
  const checkedList = tableRef.value.getCheckboxRecords()
  console.log('checkedList::::::', checkedList)
  if (checkedList.length === 0) {
    ElMessage.error('请勾选要报备的楼盘!')
    return
  } else if (checkedList.length > props.max) {
    ElMessage.error(`最多允许报备${props.max}个楼盘!`)
    return
  }
  emits('submit', checkedList)
}

const init = () => {
  initEnums()
  getList()
}

init()
</script>

<template>
  <div v-loading="loading" class="checked-building-dialog">
    <el-dialog
      :model-value="true"
      draggable
      :fullscreen="true"
      width="960px"
      title="选择楼盘"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closeCheckBuildingDialog(emits)
        }
      "
    >
      <TableBox
        :pagination="false"
        :total="checkBuildDialog.total"
        :show-setting="false"
        show-toolbar
        content-padding="0"
        @ready="setMaxHeight"
      >
        <template #header>
          <QueryBox @search="handleSearch" @reset="handleReset">
            <template #show>
              <QueryItem label="区域" label-width="70">
                <AreaSearch
                  v-model="checkBuildDialog.search.regionAndAreaCodes"
                  multiple
                  input-width="200px"
                />
              </QueryItem>
              <QueryItem label="楼盘" label-width="70">
                <el-input
                  v-model.trim="checkBuildDialog.search.villageName"
                  placeholder="楼盘名称模糊搜索"
                />
              </QueryItem>
              <QueryItem label="价格" label-width="70">
                <IntervalSearch
                  :placeholder="checkBuildDialog.search.PRICE_TYPE"
                  :enums="enumMap['HouseNewPriceScreenEnum']"
                  unit="元"
                  @change="handleIntervalChange($event, 'PRICE_TYPE')"
                />
              </QueryItem>
              <QueryItem label="面积" label-width="70">
                <IntervalSearch
                  :placeholder="checkBuildDialog.search.AREA_TYPE"
                  :enums="enumMap['HouseNewAreaScreenEnum']"
                  unit="㎡"
                  @change="handleIntervalChange($event, 'AREA_TYPE')"
                />
              </QueryItem>
              <QueryItem label="居室" label-width="70">
                <el-select
                  v-model="checkBuildDialog.search.roomCodes"
                  placeholder="请选择"
                  multiple
                  filterable
                  class="jy-el-select"
                >
                  <el-option
                    v-for="item in enumMap['HouseNewHouseTypeEnum']"
                    :key="item.code"
                    :label="item.label"
                    :value="item.code"
                  />
                </el-select>
              </QueryItem>
            </template>
            <template #hide>
              <QueryItem label="开盘时间" label-width="70">
                <el-date-picker
                  v-model="checkBuildDialog.search.openDateList"
                  type="daterange"
                  unlink-panels
                  range-separator="至"
                  start-placeholder="开始日期"
                  end-placeholder="结束日期"
                  :shortcuts="shortcuts"
                  size="default"
                  format="YYYY/MM/DD"
                  value-format="YYYY-MM-DD"
                />
              </QueryItem>
              <QueryItem label="交房日期" label-width="70">
                <el-date-picker
                  v-model="checkBuildDialog.search.deliveryTimeList"
                  type="daterange"
                  unlink-panels
                  range-separator="至"
                  start-placeholder="开始日期"
                  end-placeholder="结束日期"
                  :shortcuts="shortcuts"
                  size="default"
                  format="YYYY/MM/DD"
                  value-format="YYYY-MM-DD"
                />
              </QueryItem>
            </template>
          </QueryBox>
        </template>
        <!-- top -->
        <vxe-table
          ref="tableRef"
          border
          show-overflow
          keep-source
          :data="checkBuildDialog.tableData"
          :checkbox-config="{ checkField: 'checked' }"
        >
          <vxe-column type="checkbox" width="60" />
          <vxe-column field="villageName" title="楼盘名称" min-width="100" />
          <vxe-column field="areaRegionName" title="所属区域" min-width="120" />
          <vxe-column field="priceSection" title="价格" min-width="100" />
          <vxe-column field="areaSection" title="面积" min-width="100" />
          <vxe-column field="room" title="居室" min-width="100" />
          <vxe-column field="openTime" title="开盘时间" min-width="100" />
          <vxe-column
            field="deliveryTimeMin"
            title="交房时间"
            min-width="100"
          />
          <vxe-column field="liaisonAndPhone" title="联系人" min-width="100" />
        </vxe-table>
      </TableBox>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closeCheckBuildingDialog(emits)">取消</el-button>
          <el-button :loading="loading" type="primary" @click="handleSubmit"
            >确认选择</el-button
          >
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped></style>
