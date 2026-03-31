<!-- 选择房源 -->

<script lang="ts" setup>
import { reactive } from 'vue'
import { usePageEnum } from '../../hook/usePageEnum'
import { useList } from '@/hook/useTable/useList'
import { pageValidData } from '@/api/house/rent/list'

const emits = defineEmits(['close', 'complete'])
const listQuery = reactive({
  checkStateTypes: [2], // 写死
  peopleType: 1, // 房源维护人类型1 写死
  // 以下是活的
  peopleUserId: '',
  peopleUserIdList: '',
  codeDeal: '',
  buildAreaType: '',
  buildAreaSectionVO: {},
  BUILD_SELL_TYPE: '',
  monthRentSectionVO: {},
  BUILD_RENT_TYPE: '',
  priceAverageType: '',
  // payPeriod: '',
  priceAverageSectionVO: {},
  PRICE_AVERAGE_TYPE: '',
  area: '',
  priceSell: '',
  buildArea: '',
  houseSituationName: '',
})
const { total, list, pageQuery, onSearch, onReset, currentChange, sizeChange } =
  useList(pageValidData, listQuery)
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
    // 租金区间
    case 'BUILD_RENT_TYPE':
      listQuery.buildAreaType = row.code
      listQuery.monthRentSectionVO = { min: row.min, max: row.max }
      listQuery.BUILD_RENT_TYPE = row.code ? row.codeName : row.mixName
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
    width="900px"
    title="选择房源"
    :model-value="true"
    :before-close="onClose"
  >
    <TableBox
      :total="total"
      :current="pageQuery.current"
      :size="pageQuery.size"
      @current-change="currentChange"
      @size-change="sizeChange"
      :show-setting="false"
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
                placeholder="租金区间"
                :enums="enumMap['AppLeasePriceScreenEnum']"
                unit="元"
                @change="handleIntervalChange($event, 'BUILD_RENT_TYPE')"
              />
            </QueryItem>
            <QueryItem width-percent="25%">
              <IntervalSearch
                :placeholder="'面积'"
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
                v-model="listQuery.payPeriod"
                placeholder="付款周期"
                class="w-full"
              >
                <el-option
                  v-for="item in enumMap['LeasePayPeriodEnum']"
                  :key="item.code"
                  :value="item.code"
                  :label="item.label"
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
        </QueryBox>
      </template>
      <template #default>
        <div class="flex">
          <el-table
            :data="list"
            :span-method="arraySpanMethod"
            @row-click="onComplete"
          >
            <el-table-column label="房源图" prop="coverUrl" min-width="100px">
              <template #default="{ row }">
                <div class="pl-10px pr-10px">
                  <el-image
                    class="w-50px h-50px"
                    :src="row.coverUrl"
                    :preview-src-list="[row.coverUrl]"
                  />
                </div>
              </template>
            </el-table-column>
            <el-table-column
              label="小区名称"
              prop="nameVillage"
              min-width="220px"
            >
              <template #default="{ row }">
                <div class="village-box">
                  <div class="village-box-title">{{ row.nameVillage }}</div>
                  <div class="flex justify-between">
                    <div class="village-box-desc">
                      {{ row.area }}-{{ row.codeDeal }}
                    </div>
                    <div class="mr-20px">{{ row.buildArea }}</div>
                  </div>
                  <div class="flex flex-wrap">
                    <span class="tip">优质好房</span>
                    <div v-for="item in row.houseTags" :key="item" class="icon">
                      {{ item }}
                    </div>
                  </div>
                </div>
              </template>
            </el-table-column>
            <el-table-column
              label="月租金（元/月）"
              min-width="140px"
              prop="monthRent"
            />
            <el-table-column
              min-width="100"
              label="面积（m²）"
              prop="buildArea"
            />
            <el-table-column min-width="100" label="居室" prop="leaseWayName" />
            <el-table-column
              min-width="100"
              label="付款周期"
              prop="payPeriodName"
            />
            <el-table-column
              min-width="100"
              label="朝向"
              prop="directionName"
            />
            <el-table-column min-width="100" label="装修" prop="fitUpName" />
            <el-table-column
              min-width="100"
              label="房源状态"
              prop="houseStateName"
            />
          </el-table>
        </div>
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
