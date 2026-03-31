<!--
 * @Description: 选择租房房源（列表）
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-30 13:40:39
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-15 15:07:06
-->
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import { isLoading as loading } from '@/utils/http'
import useCheckRentHouseDialog from '@/views/customer/source/management/hook/rentDetail/useCheckRentHouseDialog'

const tableRef = ref(null)
const emits = defineEmits(['checked', 'close'])
const {
  enumMap,
  initEnums,
  checkState,
  setMaxHeight,
  handleCurrentChange,
  handleSizeChange,
  handleSearch,
  handleReset,
  getList,
  closeCheckRentHouseDialog,
  handleIntervalChange
} = useCheckRentHouseDialog()

const handleSubmit = async () => {
  const checkedList = tableRef.value.getCheckboxRecords()
  console.log('checkedList::::::', checkedList)
  if (checkedList.length === 0) {
    ElMessage.error('请勾选要约看的的房源!')
    return
  } else if (checkedList.length > 1) {
    ElMessage.error('最多允许勾选1个房源!')
    return
  }
  closeCheckRentHouseDialog(emits)
  emits('checked', checkedList[0])
}

const init = () => {
  initEnums()
  getList()
}

init()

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

// 维护人-检索
watch(
  () => checkState.search.relatedPeopleType,
  (nVal) => {
    const relatedPeopleValue = checkState.search.relatedPeopleValue || []
    if (relatedPeopleValue.length) {
      checkState.search.relatedPeople = {
        type: nVal,
        userId: relatedPeopleValue[0],
      }
    } else {
      checkState.search.relatedPeople = null
    }
  }
)
</script>

<template>
  <div v-loading="loading" class="check-rent-house-dialog">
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
          closeCheckRentHouseDialog(emits)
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
              <QueryItem label="租金区间" label-width="70">
                <IntervalSearch :placeholder="checkState.search.MONTH_RENT_TYPE"
                  :enums="enumMap['HouseNewTotalPriceScreenEnum']" unit="万元"
                  :default-min="checkState.search.monthRentSectionVO?.min"
                  :default-max="checkState.search.monthRentSectionVO?.max"
                  @change="handleIntervalChange($event, 'MONTH_RENT_TYPE')" />
              </QueryItem>
              <QueryItem label="户室选择" label-width="70">
                <el-select v-model="checkState.search.numBedroomTypes" multiple placeholder="请选择" filterable
                  class="jy-el-select">
                  <el-option v-for="item in enumMap['HouseSecondHouseRoomEnum']" :key="item.code" :label="item.label"
                    :value="item.code" />
                </el-select>
              </QueryItem>
             
              <QueryItem label="小区名称" label-width="70">
                <el-input v-model.trim="checkState.search.villageName" placeholder="小区名称模糊搜索" />
              </QueryItem>
              <QueryItem label="房源编号" label-width="70">
                <el-input v-model.trim="checkState.search.codeDeal" placeholder="房源编号模糊搜索" />
              </QueryItem>
            </template>
            <template #hide>
              <QueryItem label="面积区间" label-width="70">
                <IntervalSearch :placeholder="checkState.search.BUILD_AREA_TYPE" :enums="enumMap['HouseNewAreaScreenEnum']"
                  unit="㎡" :default-min="checkState.search.buildAreaSectionVO?.min"
                  :default-max="checkState.search.buildAreaSectionVO?.max"
                  @change="handleIntervalChange($event, 'BUILD_AREA_TYPE')" />
              </QueryItem>
              <QueryItem label="房屋配套">
              <el-select v-model="checkState.search.houseMatchingCodes" multiple placeholder="请选择" filterable
                class="jy-el-select">
                <el-option v-for="item in enumMap['HouseMatingEnum']" :key="item.code" :label="item.label"
                  :value="item.code" />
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
          <vxe-column field="villageName" title="小区名称" min-width="100" />
          <vxe-column field="codeDeal" title="房源编号" min-width="120" />
          <vxe-column field="area" title="所属区域" min-width="100" />
          <vxe-column field="monthRent" title="价格" min-width="100" />
          <vxe-column field="toku" title="居室" min-width="100" />
          <vxe-column field="buildArea" title="面积" min-width="100" />
          <vxe-column field="houseMatching" title="配套" min-width="100" />
          <vxe-column field="accendantUserName" title="维护人" min-width="100" />
          <vxe-column field="accendantDeptName" title="维护人部门" min-width="100" />
        </vxe-table>
      </TableBox>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closeCheckRentHouseDialog(emits)">取消</el-button>
          <el-button :loading="loading" type="primary" @click="handleSubmit">确认选择</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
.check-rent-house-dialog {
}
</style>
