<!--
 * @Author: dongyu
 * @Date: 2023-03-01 16:10:23
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-17 17:00:17
 * @Description: 选择房源
-->

<script lang="ts" setup>
import { reactive } from 'vue'
import { usePageEnum } from '../../hook/usePageEnum'
import { useList } from '@/hook/useTable/useList'
import { secondHouseTabEnable } from '@/api/house/second/list'

const emits = defineEmits(['close', 'complete'])
const listQuery = reactive({
  checkStateTypes: [2], // 写死
  peopleType: 1, // 房源维护人类型1 写死
  // 以下是活的
  peopleUserId: '',
  peopleUserIdList: '',
  codeDeal: '',
  priceSellType: '',
  priceSellSectionVO: {},
  PRICE_SELL_TYPE: '',
  buildAreaType: '',
  buildAreaSectionVO: {},
  BUILD_SELL_TYPE: '',
  priceAverageType: '',
  priceAverageSectionVO: {},
  PRICE_AVERAGE_TYPE: '',
  area: '',
  priceSell: '',
  buildArea: '',
  houseSituationName: '',
  purpose: '',
})
const { total, list, pageQuery, onSearch, onReset, currentChange, sizeChange } =
  useList(secondHouseTabEnable, listQuery)
const { enumMap, initEnum } = usePageEnum()
function onClose() {
  emits('close')
}
function onComplete(row) {
  emits('complete', row)
  emits('close')
}
function arraySpanMethod({ row, column, rowIndex, columnIndex }) {
  if (columnIndex === 1) {
    return [1, 2]
  } else if (columnIndex === 2) {
    return [0, 0]
  }
}
/**
 * 处理
 *
 * @param {*} row
 * @param {*} type
 */
function handleIntervalChange(row, type) {
  switch (type) {
    // 售价区间
    case 'PRICE_SELL_TYPE':
      listQuery.priceSellType = row.code
      listQuery.priceSellSectionVO = { min: row.min, max: row.max }
      listQuery.PRICE_SELL_TYPE = row.code ? row.codeName : row.mixName
      break
    // 面积区间
    case 'BUILD_SELL_TYPE':
      listQuery.buildAreaType = row.code
      listQuery.buildAreaSectionVO = { min: row.min, max: row.max }
      listQuery.BUILD_SELL_TYPE = row.code ? row.codeName : row.mixName
      break
    // 单价区间
    case 'PRICE_AVERAGE_TYPE':
      listQuery.priceAverageType = row.code
      listQuery.priceAverageSectionVO = { min: row.min, max: row.max }
      listQuery.PRICE_AVERAGE_TYPE = row.code ? row.codeName : row.mixName
      break
  }
}
initEnum()
onSearch()
</script>

<template>
  <el-dialog
    width="1100px"
    top="30px"
    title="选择房源"
    :model-value="true"
    :before-close="onClose"
  >
    <TableBox
      :show-setting="false"
      :total="total"
      :current="pageQuery.current"
      :size="pageQuery.size"
      @current-change="currentChange"
      @size-change="sizeChange"
    >
      <template #header>
        <QueryBox :has-more="false" @search="onSearch" @reset="onReset">
          <template #show>
            <QueryItem width-percent="25%">
              <AreaSearch
                v-model="listQuery.area"
                multiple
                input-width="200px"
              />
            </QueryItem>
            <QueryItem width-percent="25%">
              <el-input
                v-model="listQuery.codeDeal"
                placeholder="房源编号或小区名称"
              />
            </QueryItem>
            <QueryItem width-percent="25%">
              <IntervalSearch
                placeholder="售价区间"
                :enums="enumMap['HouseNewTotalPriceScreenEnum']"
                unit="万元"
                @change="handleIntervalChange($event, 'PRICE_SELL_TYPE')"
              />
            </QueryItem>
            <QueryItem width-percent="25%">
              <IntervalSearch
                :placeholder="'面积区间'"
                :enums="enumMap['HouseNewAreaScreenEnum']"
                unit="㎡"
                @change="handleIntervalChange($event, 'BUILD_SELL_TYPE')"
              />
            </QueryItem>
            <QueryItem width-percent="25%">
              <el-select
                v-model="listQuery.houseSituationName"
                placeholder="居室"
                class="w-full"
              >
                <el-option
                  v-for="item in enumMap['houseType']"
                  :key="item.code"
                  :value="item.code"
                  :label="item.label"
                />
              </el-select>
            </QueryItem>
            <QueryItem width-percent="25%">
              <el-select
                v-model="listQuery.purpose"
                placeholder="房屋用途"
                filterable
                class="jy-el-select"
              >
                <el-option
                  v-for="item in enumMap['HousePurposeEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem width-percent="25%">
              <InputBox
                idKey="peopleUserId"
                placeholder="房源维护人"
                type="peopleSearch"
                :formData="listQuery"
              />
            </QueryItem>
          </template>
          <template #addBtn>
            <el-button type="primary">新 增</el-button>
          </template>
        </QueryBox>
      </template>
      <template #default>
        <el-table
          maxHeight="500px"
          :data="list"
          :span-method="arraySpanMethod"
          @row-click="onComplete"
        >
          <el-table-column label="房源图" prop="coverUrl">
            <template #default="{ row }">
              <el-image
                :src="row.coverUrl"
                :preview-src-list="[row.coverUrl]"
                preview-teleported
              />
            </template>
          </el-table-column>
          <el-table-column label="小区名称" min-width="220px">
            <template #default="{ row }">
              <div class="village-box">
                <div class="village-box-title">{{ row.nameVillage }}</div>
                <div class="flex justify-between">
                  <div class="village-box-desc">
                    {{ row.area }} {{ row.codeDeal }}
                  </div>
                  <div class="mr-20px">{{ row.priceSell }}</div>
                </div>
                <div class="flex flex-wrap">
                  <span class="tip" v-if="row.goodHouse">优质好房</span>
                  <div
                    v-for="item in row.houseTagName?.split(',')"
                    :key="item"
                    class="icon"
                  >
                    {{ item }}
                  </div>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="总价/万" prop="" />
          <el-table-column label="面积/m²" prop=" " />
          <el-table-column label="户室" min-width="200px" prop="toku" />
          <el-table-column label="朝向" prop="directionName" />
          <el-table-column label="装修" prop="fitUpName" />
          <el-table-column label="梯户" prop="elevatorFamily" />
          <el-table-column label="用途" prop="purposeName" />
        </el-table>
      </template>
    </TableBox>
  </el-dialog>
</template>

<style lang="scss" scoped>
:deep(.show-operation-box) {
  width: 25% !important;
  > div {
    padding: 0 !important;
    display: flex;
    justify-content: flex-end;
  }
}
:deep(.query-item) {
  padding-left: 24px;
  &:nth-of-type(4n + 1) {
    padding-left: 0;
  }
}
.village-box {
  .village-box-title {
    height: 22px;
    font-size: 18px;
    font-family: PingFangSC-Semibold, PingFang SC;
    font-weight: 600;
    color: #1f2329;
    line-height: 22px;
  }
  .village-box-desc {
    margin: 6px 0;
    height: 22px;
    font-size: 14px;
    font-family: PingFangSC-Medium, PingFang SC;
    font-weight: 500;
    color: #b6babf;
    line-height: 22px;
  }
  .tip {
    flex-shrink: 0;
    width: 60px;
    height: 20px;
    display: flex;
    justify-content: center;
    align-items: center;
    background: #ff3947;
    border-radius: 2px;
    font-size: 12px;
    font-family: PingFangSC-Regular, PingFang SC;
    color: #f6f9ff;
  }
  .icon {
    margin-left: 10px;
    padding: 0px 6px;
    display: flex;
    justify-content: center;
    align-items: center;
    background: rgba(244, 77, 3, 0.1);
    border-radius: 2px;
    font-size: 12px;
    font-family: PingFangSC-Regular, PingFang SC;
    font-weight: 400;
    color: #f44d03;
  }
}
</style>
