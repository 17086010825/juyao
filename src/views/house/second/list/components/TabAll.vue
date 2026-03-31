<!--
 * @Description: 二手房源-全部房源Tab
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-02-03 14:02:57
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-16 18:40:13
-->
<script setup lang="ts">
import useJump from '@/hook/useJump'
import coverUrl from '@/assets/emptyImg.png'
import useDialog from '@/hook/useDialog'
import { shortcuts } from '@/utils/utils'
import useTabAll from '@/views/house/second/list/hook/useTabAll'
import { PERM } from '@/directives/permission/Perm'

const { jumpQuery } = useJump()
const {
  enumMap,
  columnList,
  tabAllState,
  setMaxHeight,
  initColumns,
  initEnums,
  getList,
  handleSearch,
  handleReset,
  requestColumnsChange,
  handleIntervalChange,
  handleCurrentChange,
  handleSizeChange,
  formatHouseTags,
  requestHouseTypesByPurpose,
} = useTabAll()

// 格式化区域检索参数
watch(
  () => tabAllState.search.area,
  () => {
    const villageCodes = []
    const areaCodes = []
    const regionCodes = []
    tabAllState.search.area.forEach((v) => {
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
    tabAllState.search.regionCodes = regionCodes

    // 区域-商圈
    tabAllState.search.areaCodes = areaCodes

    // 区域-小区
    tabAllState.search.villageCodes = villageCodes
  }
)

// 格式化角色房源检索
watch(
  () => tabAllState.search.peopleUserIds,
  (nVal) => {
    tabAllState.search.peopleUserId = nVal?.length > 0 ? nVal[nVal.length - 1] : null
  }
)

// 根据房屋用途查询房屋类型
watch(
  () => tabAllState.search.purpose,
  (nVal) => {
    if (nVal) {
      requestHouseTypesByPurpose({ type: 'houseTypeEnum', purpose: nVal })
    }
  }
)
const init = async () => {
  await initEnums()
  await initColumns()
  getList()
}

init()

defineExpose({
  refresh: getList,
})
</script>

<template>
  <div>
    <TableBox
      :total="tabAllState.total"
      :current="tabAllState.search.current"
      :size="tabAllState.search.size"
      :columns="columnList"
      content-padding="0"
      @ready="setMaxHeight"
      @currentChange="handleCurrentChange"
      @sizeChange="handleSizeChange"
      @columnsChange="requestColumnsChange"
      @refreshColumn="initColumns"
    >
      <template #header>
        <QueryBox @search="handleSearch" @reset="handleReset">
          <template #show>
            <QueryItem label="区域" label-width="70">
              <AreaSearch v-model="tabAllState.search.area" multiple input-width="200px" />
            </QueryItem>
            <QueryItem label="小区名称" label-width="70">
              <el-input v-model.trim="tabAllState.search.villageName" placeholder="请输入小区名称" />
            </QueryItem>
            <QueryItem label="座栋名" label-width="70">
              <el-input v-model.trim="tabAllState.search.tungName" placeholder="栋" />
              <el-input v-model.trim="tabAllState.search.unitName" placeholder="单元" />
              <el-input v-model.trim="tabAllState.search.houseName" placeholder="房号" />
            </QueryItem>
            <QueryItem label="房源编号" label-width="70">
              <el-input v-model.trim="tabAllState.search.codeDeal" placeholder="请输入房源编号" />
            </QueryItem>
            <QueryItem label="角色房源" label-width="70">
              <el-select
                v-model="tabAllState.search.peopleType"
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
              <PeopleSearch ref="peopleSearchRef" v-model="tabAllState.search.peopleUserIds" />
            </QueryItem>
            <QueryItem label="户室选择" label-width="70">
              <el-select
                v-model="tabAllState.search.numBedroomTypes"
                multiple
                placeholder="请选择"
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
            <QueryItem label="售价区间" label-width="70">
              <IntervalSearch
                :placeholder="tabAllState.search.PRICE_SELL_TYPE"
                :enums="enumMap['HouseNewTotalPriceScreenEnum']"
                unit="万元"
                @change="handleIntervalChange($event, 'PRICE_SELL_TYPE')"
              />
            </QueryItem>
            <QueryItem label="面积区间" label-width="70">
              <IntervalSearch
                :placeholder="tabAllState.search.BUILD_SELL_TYPE"
                :enums="enumMap['HouseNewAreaScreenEnum']"
                unit="㎡"
                @change="handleIntervalChange($event, 'BUILD_SELL_TYPE')"
              />
            </QueryItem>
          </template>
          <template #hide>
            <!-- 房屋用途-房屋类型存在联动关系 -->
            <QueryItem label="房屋用途">
              <el-select v-model="tabAllState.search.purpose" placeholder="请选择" filterable class="jy-el-select">
                <el-option
                  v-for="item in enumMap['HousePurposeEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="房屋类型">
              <el-select
                v-model="tabAllState.search.houseTypes"
                multiple
                placeholder="请选择"
                filterable
                class="jy-el-select"
              >
                <el-option
                  v-for="item in tabAllState.houseTypeEnum"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="单价区间">
              <IntervalSearch
                :placeholder="tabAllState.search.PRICE_AVERAGE_TYPE"
                :enums="enumMap['HouseNewPriceScreenEnum']"
                unit="万元"
                @change="handleIntervalChange($event, 'PRICE_AVERAGE_TYPE')"
              />
            </QueryItem>
            <QueryItem label="卫生间数">
              <el-select
                v-model="tabAllState.search.numRestRoomTypes"
                multiple
                placeholder="请选择"
                filterable
                class="jy-el-select"
              >
                <el-option
                  v-for="item in enumMap['HouseSecondHouseRestEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="朝向选择">
              <el-select
                v-model="tabAllState.search.directionTypes"
                multiple
                placeholder="请选择"
                filterable
                class="jy-el-select"
              >
                <el-option
                  v-for="item in enumMap['orientation_type']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="楼层选择">
              <IntervalSearch
                :placeholder="tabAllState.search.FLOOR_TYPE"
                :enums="enumMap['HouseSecondHouseFloorEnum']"
                unit="层"
                @change="handleIntervalChange($event, 'FLOOR_TYPE')"
              />
            </QueryItem>
            <QueryItem label="装修状况">
              <el-select
                v-model="tabAllState.search.fitUpTypes"
                multiple
                placeholder="请选择"
                filterable
                class="jy-el-select"
              >
                <el-option
                  v-for="item in enumMap['HouseFitUpEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="建筑年代">
              <el-select
                v-model="tabAllState.search.buildYearType"
                placeholder="请选择"
                filterable
                class="jy-el-select"
              >
                <el-option
                  v-for="item in enumMap['HouseSecondHouseBuildYearEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="录入日期">
              <el-date-picker
                v-model="tabAllState.search.enteringTimeList"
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
            <QueryItem label="房源税费">
              <el-select
                v-model="tabAllState.search.housingTaxation"
                placeholder="请选择"
                filterable
                class="jy-el-select"
              >
                <el-option
                  v-for="item in enumMap['HouseHousingTaxationEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="把山临街">
              <el-select
                v-model="tabAllState.search.situationTypes"
                multiple
                placeholder="请选择"
                filterable
                class="jy-el-select"
              >
                <el-option
                  v-for="item in enumMap['HouseSituationEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="产权年限">
              <el-select
                v-model="tabAllState.search.ownershipYears"
                placeholder="请选择"
                filterable
                class="jy-el-select"
              >
                <el-option
                  v-for="item in enumMap['OwnershipYearsEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="标签特色">
              <el-select
                v-model="tabAllState.search.houseTagTypes"
                multiple
                placeholder="请选择"
                filterable
                class="jy-el-select"
              >
                <el-option
                  v-for="item in enumMap['HouseSecondTagEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="备注筛选">
              <el-input v-model.trim="tabAllState.search.remark" placeholder="请输入关键字" />
            </QueryItem>
            <QueryItem label="房源状态">
              <el-select
                v-model="tabAllState.search.houseStateTypes"
                multiple
                placeholder="请选择"
                filterable
                class="jy-el-select"
              >
                <el-option
                  v-for="item in enumMap['HouseStateEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="审核状态">
              <el-select
                v-model="tabAllState.search.checkStateTypes"
                multiple
                placeholder="请选择"
                filterable
                class="jy-el-select"
              >
                <el-option
                  v-for="item in enumMap['HouseAuditExamineEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <el-table ref="tableRef" border row-key="id" :data="tabAllState.tableData" :max-height="tabAllState.maxHeight">
        <el-table-column
          v-for="item in columnList.filter((v) => v.flagShow === 1)"
          :key="item.fieldName"
          :prop="item.fieldName"
          :label="item.fieldValue"
          :min-width="item.width || 100"
        >
          <!-- 房源图片 -->
          <template v-if="item.fieldName === 'coverUrl'" #default="{ row }">
            <el-image style="width: 130px; height: 80px" :src="row.coverUrl || coverUrl" fit="cover" />
          </template>
          <!-- 小区名称 -->
          <template v-else-if="item.fieldName === 'nameVillage'" #default="{ row }">
            <div>
              <template v-if="row.butPcPerm?.includes(PERM.link_house_detail)">
                <el-button link type="primary" @click="jumpQuery('secondHandDetail', { id: row.id })">
                  <span class="house-title">{{ row[item.fieldName] }}</span>
                </el-button>
              </template>
              <template v-else>{{ row[item.fieldName] }}</template>
              <div class="house-area-box">
                <span class="house-area-item">{{ row.area }}</span>
                <span class="house-area-item jy-padding-l10">{{ row.codeDeal }}</span>
              </div>
              <div class="house-tag-box">
                <span v-if="row.goodHouse" class="jy-bg-red-white">优质好房</span>
                <span v-for="(item, i) in formatHouseTags(row.houseTagName)" :key="i" class="jy-bg-white-orange">{{
                  item
                }}</span>
              </div>
            </div>
          </template>
          <template v-else #default="{ row }">{{ row[item.fieldName] || '-' }}</template>
        </el-table-column>
      </el-table>
    </TableBox>
  </div>
</template>

<style lang="scss" scoped>
.house-title {
  font-weight: bold;
  color: #1f2329;
  font-size: 17px;
}

.house-area-box {
  height: 24px;
  line-height: 22px;

  .house-area-item {
    color: #b6babf;
  }
}

.house-tag-box {
  display: flex;
  gap: 6px;
  height: 24px;
  line-height: 20px;
}
</style>
