<!--
 * @Description: 二手房源收藏
 * @Date: 2023-01-28 14:23:19
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-31 08:28:45
 * @FilePath: \juyao-business\src\views\house\second\collection\index.vue
-->
<script lang="ts" setup>
import ManageDialog from '@/views/house/second/collection/dialog/Manage.vue'
import Table from '@/views/house/second/collection/components/Table.vue'
import { useDialogStore } from '@/views/house/second/collection/store/useDialogStore'
import { useCollectionStore } from './store/useCollectionStore'
const {
  collState,
  tabList,
  handleCurrentChange,
  sizeChange,
  onSearch,
  onReset,
  handleIntervalChange,
  initEnum,
  enumMap,
  getTab,
  getList,
  page,
} = useCollectionStore()

const { dialogState, collectionClick } = useDialogStore()
initEnum()
getTab()
setTimeout(() => {
  getList()
}, 1000)
</script>
<template>
  <div>
    <el-button type="primary" class="manage-card" @click="collectionClick"
      >管理收藏夹</el-button
    >
    <el-tabs v-model="page.favoriteId" type="card">
      <el-tab-pane
        v-for="item in collState.tabList"
        :key="item.id"
        :label="item.favoriteName"
        :name="item.id"
      >
        <TableBox
          :loading="collState.loading"
          :total="collState.total"
          :current="page.current"
          :size="page.size"
          @currentChange="handleCurrentChange"
          @sizeChange="sizeChange"
        >
          <template #header>
            <QueryBox
              :has-more="true"
              :has-add="false"
              @search="onSearch"
              @reset="onReset"
            >
              <template #show>
                <QueryItem label="区域选择">
                  <AreaSearch
                    v-model="collState.listQuery.expectAreaCodes"
                    input-width="200px"
                    multiple
                  />
                </QueryItem>
                <QueryItem label="小区名称">
                  <el-input
                    v-model="collState.listQuery.villageName"
                    placeholder="请输入小区名称"
                  />
                </QueryItem>
                <QueryItem label="座栋名称">
                  <div class="tung-box">
                    <el-input
                      v-model="collState.listQuery.tungName"
                      placeholder="栋"
                    />
                    <el-input
                      v-model="collState.listQuery.unitName"
                      placeholder="单元"
                    />
                    <el-input
                      v-model="collState.listQuery.houseName"
                      placeholder="房号"
                    />
                  </div>
                </QueryItem>
                <QueryItem label="房屋用途">
                  <el-select
                    v-model="collState.listQuery.purpose"
                    style="width: 100%"
                    placeholder="请选择房屋用途"
                  >
                    <el-option
                      v-for="item in enumMap['HousePurposeEnum']"
                      :key="item.code"
                      :label="item.label"
                      :value="item.code"
                    />
                  </el-select>
                </QueryItem>
                <QueryItem label="房源编号">
                  <el-input
                    v-model="collState.listQuery.codeDeal"
                    placeholder="请输入房源编号"
                  />
                </QueryItem>
                <QueryItem label="角色房源">
                  <el-select
                    v-model="collState.listQuery.relatedPeople.type"
                    style="width: 100%"
                    placeholder="维护人"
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
                    v-model="collState.listQuery.relatedPeople.id"
                  />
                </QueryItem>
                <QueryItem label="售价区间">
                  <IntervalSearch
                    :placeholder="collState.listQuery.SALE"
                    :enums="enumMap['HouseNewTotalPriceScreenEnum']"
                    unit="万元"
                    @change="handleIntervalChange($event, 'SALE')"
                  />
                </QueryItem>
                <QueryItem label="面积区间">
                  <IntervalSearch
                    :placeholder="collState.listQuery.AREA"
                    :enums="enumMap['HouseNewAreaScreenEnum']"
                    unit="㎡"
                    @change="handleIntervalChange($event, 'AREA')"
                  />
                </QueryItem>
              </template>
              <template #hide>
                <QueryItem label="单价区间">
                  <IntervalSearch
                    :placeholder="collState.listQuery.PRICE"
                    :enums="enumMap['HouseNewPriceScreenEnum']"
                    unit="元"
                    @change="handleIntervalChange($event, 'PRICE')"
                  />
                </QueryItem>
                <QueryItem label="户室选择">
                  <el-select
                    v-model="collState.listQuery.numBedroomTypes"
                    style="width: 100%"
                    multiple
                    placeholder="请选择户室"
                  >
                    <el-option
                      v-for="item in enumMap['HouseSecondHouseRoomEnum']"
                      :key="item.code"
                      :label="item.label"
                      :value="item.code"
                    />
                  </el-select>
                </QueryItem>
                <QueryItem label="卫生间数">
                  <el-select
                    v-model="collState.listQuery.numRestRoomTypes"
                    style="width: 100%"
                    multiple
                    placeholder="请选择卫生间数"
                  >
                    <el-option
                      v-for="item in enumMap['HouseSecondHouseRestEnum']"
                      :key="item.code"
                      :label="item.label"
                      :value="item.code"
                    />
                  </el-select>
                </QueryItem>
                <QueryItem label="楼层选择">
                  <el-select
                    v-model="collState.listQuery.floor"
                    style="width: 100%"
                    placeholder="请选择楼层"
                  >
                    <el-option
                      v-for="item in enumMap['HouseSecondHouseFloorEnum']"
                      :key="item.code"
                      :label="item.label"
                      :value="item.code"
                    />
                  </el-select>
                </QueryItem>
                <QueryItem label="朝向选择">
                  <el-select
                    v-model="collState.listQuery.directionTypes"
                    style="width: 100%"
                    multiple
                    placeholder="请选择朝向"
                  >
                    <el-option
                      v-for="item in enumMap['orientation_type']"
                      :key="item.code"
                      :label="item.label"
                      :value="item.code"
                    />
                  </el-select>
                </QueryItem>
                <QueryItem label="录入日期">
                  <el-date-picker
                    v-model="collState.listQuery.enteringTimeList"
                    type="daterange"
                    unlink-panels
                    range-separator="至"
                    start-placeholder="开始日期"
                    end-placeholder="结束日期"
                    size="default"
                    format="YYYY/MM/DD"
                    value-format="YYYY-MM-DD"
                  />
                </QueryItem>
                <QueryItem label="装修状况">
                  <el-select
                    v-model="collState.listQuery.fitUpTypes"
                    style="width: 100%"
                    multiple
                    placeholder="请选择装修状况"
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
                  <IntervalSearch
                    :placeholder="collState.listQuery.YEAR"
                    :enums="enumMap['HouseSecondHouseBuildYearEnum']"
                    unit="年"
                    @change="handleIntervalChange($event, 'YEAR')"
                  />
                </QueryItem>
                <QueryItem label="产权年限">
                  <el-select
                    v-model="collState.listQuery.ownershipYears"
                    style="width: 100%"
                    placeholder="请选择产权年限"
                  >
                    <el-option
                      v-for="item in enumMap['OwnershipYearsEnum']"
                      :key="item.code"
                      :label="item.label"
                      :value="item.code"
                    />
                  </el-select>
                </QueryItem>
                <QueryItem label="房源税费">
                  <el-select
                    v-model="collState.listQuery.housingTaxation"
                    style="width: 100%"
                    placeholder="请选择房源税费"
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
                    v-model="collState.listQuery.situationTypes"
                    style="width: 100%"
                    multiple
                    placeholder="请选择把山临街"
                  >
                    <el-option
                      v-for="item in enumMap['HouseSituationEnum']"
                      :key="item.code"
                      :label="item.label"
                      :value="item.code"
                    />
                  </el-select>
                </QueryItem>
                <QueryItem label="房屋类型">
                  <el-select
                    v-model="collState.listQuery.houseTypes"
                    style="width: 100%"
                    multiple
                    placeholder="请选择房屋类型"
                  >
                    <el-option
                      v-for="item in enumMap['HouseTypeEnum']"
                      :key="item.code"
                      :label="item.label"
                      :value="item.code"
                    />
                  </el-select>
                </QueryItem>
                <QueryItem label="标签特色">
                  <el-select
                    v-model="collState.listQuery.houseTagTypes"
                    style="width: 100%"
                    multiple
                    placeholder="请选择标签特色"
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
                  <el-input
                    v-model="collState.listQuery.remark"
                    placeholder="请输入"
                  />
                </QueryItem>
                <QueryItem label="房源状态">
                  <el-select
                    v-model="collState.listQuery.houseStateTypes"
                    style="width: 100%"
                    multiple
                    placeholder="请选择房源状态"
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
                    v-model="collState.listQuery.checkStateTypes"
                    style="width: 100%"
                    multiple
                    placeholder="请选择房源状态"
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

          <template #default="{ maxHeight }">
            <Table :max-height="maxHeight" :table-data="collState.tableData" />
          </template>
          <template #footer />
        </TableBox>
      </el-tab-pane>
    </el-tabs>
    <!-- 管理收藏夹 -->
    <ManageDialog
      v-if="dialogState.manageDialog"
      @on-cancel="dialogState.manageDialog = false"
      @refresh="getList(), getTab()"
    />
  </div>
</template>
<style lang="scss" scoped>
.tung-box {
  display: flex;
}

.manage-card {
  position: fixed;
  top: 96px;
  right: 13px;
  z-index: 99;
}
</style>
