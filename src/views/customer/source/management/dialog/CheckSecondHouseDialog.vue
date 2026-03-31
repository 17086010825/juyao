<!--
 * @Description: 选择二手房源（列表）
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-25 13:19:45
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-01-29 09:59:17
-->
<script setup lang="ts">
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance } from 'element-plus'
import type { VxeTableEvents, VxeTableInstance } from 'vxe-table'
import type * as CustomerType from '@/views/customer/source/management/types'
import useCheckSecondHouseDialog from '@/views/customer/source/management/hook/secondDetail/useCheckSecondHouseDialog'
import { isLoading as loading } from '@/utils/http'
import { shortcuts } from '@/utils/utils'

const tableRef = ref(null)
const emits = defineEmits(['checked', 'close'])
const {
  checkState,
  enumMap,
  initEnums,
  setMaxHeight,
  handleCurrentChange,
  handleSizeChange,
  handleSearch,
  handleReset,
  getList,
  handleIntervalChange,
  closeCheckSecondHouseDialog,
} = useCheckSecondHouseDialog()

const handleSubmit = async () => {
  const checkedList = tableRef.value.getCheckboxRecords()
  if (checkedList.length === 0) {
    ElMessage.error('请勾选要约看的的房源!')
    return
  } else if (checkedList.length > 1) {
    ElMessage.error('最多允许勾选1个房源!')
    return
  }
  closeCheckSecondHouseDialog(emits)
  emits('checked', checkedList[0])
}

const init = async () => {
  await initEnums()
  getList()
}

init()

// 维护人-检索
watch(
  () => checkState.search.relatedPeopleValue,
  (nVal) => {
    if (checkState.search.relatedPeopleType) {
      checkState.search.relatedPeople =
        nVal?.length > 0
          ? {
              type: checkState.search.relatedPeopleType,
              userId: nVal[nVal.length - 1],
            }
          : null
    } else {
      checkState.search.relatedPeople = null
    }
  }
)

// 格式化区域检索参数
watch(
  () => checkState.search.area,
  () => {
    const villageCodes = []
    const areaCodes = []
    const regionCodes = []
    checkState.search.area.forEach((v) => {
      if (v.length === 3) {
        villageCodes.push(v[v.length - 1])
      }
      if (v.length === 2) {
        areaCodes.push(v[v.length - 1])
      }
      if (v.length === 1) {
        regionCodes.push(v[v.length - 1])
      }
    })
    // 区域-行政区
    checkState.search.regionCodes = regionCodes

    // 区域-商圈
    checkState.search.areaCodes = areaCodes

    // 区域-小区
    checkState.search.villageCodes = villageCodes
  }
)
</script>

<template>
  <div v-loading="loading" class="check-second-house-dialog">
    <el-dialog
      :model-value="true"
      draggable
      :fullscreen="true"
      width="960px"
      title="选择房源"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closeCheckSecondHouseDialog(emits)
        }
      "
    >
      <TableBox
        :total="checkState.total"
        :show-setting="false"
        show-toolbar
        content-padding="0"
        @ready="setMaxHeight"
        @sizeChange="handleSizeChange"
        @currentChange="handleCurrentChange"
      >
        <template #header>
          <QueryBox @search="handleSearch" @reset="handleReset">
            <template #show>
              <QueryItem label="所属区域" label-width="70">
                <AreaSearch v-model="checkState.search.area" multiple input-width="200px" />
              </QueryItem>
              <QueryItem label="总价" label-width="70">
                <IntervalSearch
                  :placeholder="checkState.search.ZJ"
                  :enums="enumMap['HouseNewTotalPriceScreenEnum']"
                  unit="万"
                  :default-min="checkState.search.priceSellSectionVO?.min"
                  :default-max="checkState.search.priceSellSectionVO?.max"
                  @change="handleIntervalChange($event, 'ZJ')"
                />
              </QueryItem>
              <QueryItem label="面积" label-width="70">
                <IntervalSearch
                  :placeholder="checkState.search.MJ"
                  :enums="enumMap['HouseNewAreaScreenEnum']"
                  unit="㎡"
                  @change="handleIntervalChange($event, 'MJ')"
                />
              </QueryItem>
              <QueryItem label="小区名称" label-width="70">
                <el-input v-model.trim="checkState.search.villageName" placeholder="小区名称模糊搜索" />
              </QueryItem>
              <QueryItem label="房源编号" label-width="70">
                <el-input v-model.trim="checkState.search.codeDeal" placeholder="房源编号模糊搜索" />
              </QueryItem>
            </template>
            <template #hide>
              <QueryItem label="居室" label-width="70">
                <el-select
                  v-model="checkState.search.numBedroomTypes"
                  placeholder="请选择"
                  multiple
                  filterable
                  class="jy-el-select"
                >
                  <el-option
                    v-for="item in enumMap['HouseSecondHouseRoomEnum']"
                    :key="item.code"
                    :label="item.label"
                    :value="item.code"
                  />
                </el-select>
              </QueryItem>
              <QueryItem label="楼层" label-width="70">
                <el-select v-model="checkState.search.floorType" placeholder="请选择" filterable class="jy-el-select">
                  <el-option
                    v-for="item in enumMap['HouseSecondHouseFloorEnum']"
                    :key="item.code"
                    :label="item.label"
                    :value="item.code"
                  />
                </el-select>
              </QueryItem>
              <QueryItem label="检索类型" label-width="70">
                <el-select
                  v-model="checkState.search.relatedPeopleType"
                  placeholder="请选择"
                  filterable
                  class="jy-mixin-select"
                >
                  <el-option
                    v-for="item in enumMap['SecondRelatedPeopleEnum']"
                    :key="item.code"
                    :label="item.label"
                    :value="item.code"
                  />
                </el-select>
                <PeopleSearch
                  ref="peopleSearchRef"
                  v-model="checkState.search.relatedPeopleValue"
                  input-width="410px"
                />
              </QueryItem>
            </template>
          </QueryBox>
        </template>
        <vxe-table
          ref="tableRef"
          border
          show-overflow
          keep-source
          :data="checkState.houseList"
          :checkbox-config="{ checkField: 'checked' }"
        >
          <vxe-column type="checkbox" width="60" />
          <vxe-column field="nameVillage" title="小区名称" min-width="100" />
          <vxe-column field="codeDeal" title="房源编号" min-width="120" />
          <vxe-column field="area" title="所属区域" min-width="100" />
          <vxe-column field="priceAverage" title="单价" min-width="100" />
          <vxe-column field="priceSell" title="总价" min-width="100" />
          <vxe-column field="toku" title="居室" min-width="100" />
          <vxe-column field="buildArea" title="面积" min-width="100" />
          <vxe-column field="directionName" title="朝向" min-width="100" />
          <vxe-column field="floor" title="楼层" min-width="100" />
          <vxe-column field="accendantUserName" title="维护人" min-width="100" />
          <vxe-column field="accendantDeptName" title="维护人部门" min-width="100" />
        </vxe-table>
      </TableBox>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closeCheckSecondHouseDialog(emits)">取消</el-button>
          <el-button :loading="loading" type="primary" @click="handleSubmit">确认选择</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
.check-second-house-dialog {
}
</style>
