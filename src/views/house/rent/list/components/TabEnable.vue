<!--
 * @Description: 二手房源-有效房源Tab
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-02-06 11:29:57
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-20 08:42:05
-->
<script setup lang="ts">
import useJump from '@/hook/useJump'
import useDialog from '@/hook/useDialog'
import { shortcuts } from '@/utils/utils'
import { PERM } from '@/directives/permission/Perm'
import useTabEnable from '@/views/house/rent/list/hook/useTabEnable'
import TransferRentHousingDialog from '@/views/house/rent/list/dialog/TransferRentHousingDialog.vue'
import TransferPasswordValidateDialog from '@/views/house/rent/list/dialog/TransferPasswordValidateDialog.vue'

const { jumpQuery } = useJump()
const { dialog, openDialog, closeDialog } = useDialog()
const {
  enumMap,
  columnList,
  tabEnableState,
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
  handleListSearchChanged,
  handleOpenTransferDialog,
  handleSubmitTransferValidate,
} = useTabEnable()

// 格式化区域检索参数
watch(
  () => tabEnableState.search.area,
  () => {
    const villageCodes = []
    const areaCodes = []
    const regionCodes = []
    tabEnableState.search.area.forEach((v) => {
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
    tabEnableState.search.regionCodes = regionCodes

    // 区域-商圈
    tabEnableState.search.areaCodes = areaCodes

    // 区域-小区
    tabEnableState.search.villageCodes = villageCodes
  },
)

// 格式化角色房源检索
watch(
  () => tabEnableState.search.peopleUserIds,
  (nVal) => {
    tabEnableState.search.peopleUserId =
      nVal?.length > 0 ? nVal[nVal.length - 1] : null
  },
)

// 根据房屋用途查询房屋类型
watch(
  () => tabEnableState.search.purpose,
  (nVal) => {
    if (nVal) {
      requestHouseTypesByPurpose({ type: 'houseMatingEnum', purpose: nVal })
    } else {
      tabEnableState.houseTypeEnum = enumMap['HouseMatingEnum']
    }
  },
)
const coverUrl =
  'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg'

const handleSubmitTransfer = () => {
  closeDialog('TransferRentHousingDialog')
  getList()
}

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
      :total="tabEnableState.total"
      :current="tabEnableState.search.current"
      :size="tabEnableState.search.size"
      :columns="columnList"
      content-padding="0"
      :show-toolbar="true"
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
              <AreaSearch
                v-model="tabEnableState.search.area"
                multiple
                input-width="200px"
              />
            </QueryItem>
            <QueryItem label="小区名称" label-width="70">
              <el-input
                v-model.trim="tabEnableState.search.villageName"
                placeholder="请输入小区名称"
              />
            </QueryItem>
            <QueryItem label="座栋名" label-width="70">
              <el-input
                v-model.trim="tabEnableState.search.tungName"
                placeholder="栋"
              />
              <el-input
                v-model.trim="tabEnableState.search.unitName"
                placeholder="单元"
              />
              <el-input
                v-model.trim="tabEnableState.search.houseName"
                placeholder="房号"
              />
            </QueryItem>
            <QueryItem label="房源编号" label-width="70">
              <el-input
                v-model.trim="tabEnableState.search.codeDeal"
                placeholder="请输入房源编号"
              />
            </QueryItem>
            <QueryItem label="角色房源" label-width="70">
              <el-select
                v-model="tabEnableState.search.peopleType"
                placeholder="请选择"
                filterable
                class="jy-mixin-select"
              >
                <el-option
                  v-for="item in enumMap['LeaseRelatedPeopleEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
              <PeopleSearch
                ref="peopleSearchRef"
                v-model="tabEnableState.search.peopleUserIds"
              />
            </QueryItem>
            <QueryItem label="付款周期" label-width="70">
              <el-select
                v-model="tabEnableState.search.payPeriod"
                multiple
                placeholder="请选择"
                filterable
                class="jy-el-select"
              >
                <el-option
                  v-for="item in enumMap['LeasePayPeriodEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="租金区间" label-width="70">
              <IntervalSearch
                :placeholder="tabEnableState.search.PRICE_RENT_TYPE"
                :enums="enumMap['AppLeasePriceScreenEnum']"
                unit="元"
                @change="handleIntervalChange($event, 'PRICE_RENT_TYPE')"
              />
            </QueryItem>
            <QueryItem label="面积区间" label-width="70">
              <IntervalSearch
                :placeholder="tabEnableState.search.BUILD_AREA_TYPE"
                :enums="enumMap['HouseNewAreaScreenEnum']"
                unit="㎡"
                @change="handleIntervalChange($event, 'BUILD_AREA_TYPE')"
              />
            </QueryItem>
          </template>
          <template #hide>
            <QueryItem label="出租方式">
              <el-select
                v-model="tabEnableState.search.leaseWay"
                placeholder="请选择"
                filterable
                class="jy-el-select"
              >
                <el-option
                  v-for="item in enumMap['LeaseWayEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="入住日期">
              <el-select
                v-model="tabEnableState.search.canInDate"
                placeholder="请选择"
                filterable
                class="jy-el-select"
              >
                <el-option
                  v-for="item in enumMap['LeaseCanInDateEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="租期选择">
              <el-select
                v-model="tabEnableState.search.leaseType"
                multiple
                placeholder="请选择"
                filterable
                class="jy-el-select"
              >
                <el-option
                  v-for="item in enumMap['LeaseTypeEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="户室选择">
              <el-select
                v-model="tabEnableState.search.numBedroomTypes"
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
            <QueryItem label="卫生间数">
              <el-select
                v-model="tabEnableState.search.numRestRoomTypes"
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
            <QueryItem label="装修状况">
              <el-select
                v-model="tabEnableState.search.fitUpTypes"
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
            <QueryItem label="朝向选择">
              <el-select
                v-model="tabEnableState.search.directionTypes"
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
                :placeholder="tabEnableState.search.FLOOR_TYPE"
                :enums="enumMap['HouseSecondHouseFloorEnum']"
                unit="层"
                @change="handleIntervalChange($event, 'FLOOR_TYPE')"
              />
            </QueryItem>
            <QueryItem label="房屋配套">
              <el-select
                v-model="tabEnableState.search.houseMatchingCodes"
                multiple
                placeholder="请选择"
                filterable
                class="jy-el-select"
              >
                <el-option
                  v-for="item in enumMap['HouseMatingEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="建筑年代">
              <el-select
                v-model="tabEnableState.search.buildYearType"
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
            <!-- 房屋用途-房屋类型存在联动关系 -->
            <QueryItem label="房屋用途">
              <el-select
                v-model="tabEnableState.search.purpose"
                placeholder="请选择"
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
            <QueryItem label="标签特色">
              <el-select
                v-model="tabEnableState.search.houseTagTypes"
                multiple
                placeholder="请选择"
                filterable
                class="jy-el-select"
              >
                <el-option
                  v-for="item in enumMap['LeaseTagEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="备注筛选">
              <el-input
                v-model.trim="tabEnableState.search.remark"
                placeholder="请输入关键字"
              />
            </QueryItem>
            <QueryItem label="录入日期">
              <el-date-picker
                v-model="tabEnableState.search.enteringTimeList"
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
            <QueryItem label="房源状态">
              <el-select
                v-model="tabEnableState.search.houseStateTypes"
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
                v-model="tabEnableState.search.checkStateTypes"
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
      <template #toolbarLeft>
        <el-radio-group
          v-model="tabEnableState.search.flagStatus"
          @change="handleListSearchChanged"
        >
          <el-radio-button label="all">全部</el-radio-button>
          <el-radio-button label="flagMy">本人维护</el-radio-button>
          <el-radio-button label="flagShop">本店维护</el-radio-button>
        </el-radio-group>
      </template>
      <template #toolbarRight>
        <el-button
          v-auth="['houseLeaseInfos:transferLease']"
          class="add-btn"
          type="primary"
          @click="openDialog('TransferPasswordValidateDialog')"
          >转移房源</el-button
        >
      </template>
      <el-table
        ref="tableRef"
        border
        row-key="id"
        :data="tabEnableState.tableData"
        :max-height="tabEnableState.maxHeight"
      >
        <el-table-column
          v-for="item in columnList.filter((v) => v.flagShow === 1)"
          :key="item.fieldName"
          :prop="item.fieldName"
          :label="item.fieldValue"
          :min-width="item.width || 100"
        >
          <!-- 房源图片 -->
          <template v-if="item.fieldName === 'coverUrl'" #default="{ row }">
            <el-image
              style="width: 130px; height: 80px"
              :src="row.coverUrl || coverUrl"
              fit="cover"
            />
          </template>
          <!-- 小区名称 -->
          <template
            v-else-if="item.fieldName === 'nameVillage'"
            #default="{ row }"
          >
            <div>
              <template v-if="row.butPcPerm?.includes(PERM.link_house_detail)">
                <el-button
                  link
                  type="primary"
                  @click="jumpQuery('rentDetail', { id: row.id })"
                >
                  <span class="house-title">{{ row[item.fieldName] }}</span>
                </el-button>
              </template>
              <template v-else>{{ row[item.fieldName] }}</template>
              <div class="house-area-box">
                <span class="house-area-item">{{ row.area }}</span>
                <span class="house-area-item jy-padding-l10">{{
                  row.codeDeal
                }}</span>
              </div>
              <div class="house-tag-box">
                <span v-if="row.goodHouse" class="jy-bg-red-white"
                  >优质好房</span
                >
                <span
                  v-for="(item, i) in formatHouseTags(row.houseTagName)"
                  :key="i"
                  class="jy-bg-white-orange"
                  >{{ item }}</span
                >
              </div>
            </div>
          </template>
          <template v-else #default="{ row }">{{
            row[item.fieldName] || '-'
          }}</template>
        </el-table-column>
      </el-table>
    </TableBox>
    <!-- 转移房源前密码校验 -->
    <TransferPasswordValidateDialog
      v-if="dialog[`TransferPasswordValidateDialog`]"
      @close="closeDialog('TransferPasswordValidateDialog')"
      @submit="handleSubmitTransferValidate($event, openDialog, closeDialog)"
    />

    <!-- 转移房源 -->
    <TransferRentHousingDialog
      v-if="dialog[`TransferRentHousingDialog`]"
      @close="closeDialog('TransferRentHousingDialog')"
      @submit="handleSubmitTransfer"
    />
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
