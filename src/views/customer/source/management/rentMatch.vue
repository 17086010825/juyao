<!--
 * @Description: 匹配租赁房源
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-30 09:00:49
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-16 18:40:28
-->
<script setup lang="ts">
import { isLoading as loading } from '@/utils/http'
import useDialog from '@/hook/useDialog'
import useRentMatch from '@/views/customer/source/management/hook/useRentMatch'
import WriteRentBookedDialog from '@/views/customer/source/management/dialog/WriteRentBookedDialog.vue'
import WriteRentTakeDialog from '@/views/customer/source/management/dialog/WriteRentTakeDialog.vue'
import useLocation from '@/hook/useLocation'

const { params } = useLocation()
const emits = defineEmits(['close', 'submit'])
const { dialog, openDialog, closeDialog } = useDialog()
const {
  matchState,
  initEnums,
  enumMap,
  setMaxHeight,
  getList,
  handleCurrentChange,
  handleSizeChange,
  handleSearch,
  handleReset,
  requestCustomerInfo,
  requestDemandInfo,
  handleIntervalChange,
  handleSort
} = useRentMatch()



// 录约看成功回调
const handleSubmitWriteBooked = () => {
  closeDialog('writeRentBookedDialog')
  getList()
}

// 录带看成功回调
const handleSubmitWriteTake = () => {
  closeDialog('writeRentTakeDialog')
  getList()
}

// 将客源需求中筛选条件作为匹配房源的默认参数（售价区间、用途、户室、区域、面积）
const initSearch = () => {
  const demandData = matchState.demandInfo || {}
  // 租金区间
  matchState.search.monthRentSectionVO = {
    min: !`${demandData.priceMin}` ? '0' : `${demandData.priceMin}`,
    max: !`${demandData.priceMax}` ? null : `${demandData.priceMax}`
  }
  // 面积
  matchState.search.buildAreaSectionVO = {
    min: !`${demandData.areaMin}` ? '0' : `${demandData.areaMin}`,
    max: !`${demandData.areaMax}` ? null : `${demandData.areaMax}`
  }
  // 用途
  matchState.search.purpose = demandData.purpose
  // 户室
  matchState.search.numBedroomTypes = demandData.room || []
}

const init = async () => {
  await initEnums()
  await requestCustomerInfo(params.guestId, 0)
  initSearch()
  getList()
}

init()

// 格式化角色房源检索
watch(
  () => matchState.search.peopleUserIds,
  (nVal) => {
    matchState.search.peopleUserId = nVal?.length > 0 ? nVal[nVal.length - 1] : null
  }
)

// 格式化区域检索参数
watch(
  () => matchState.search.area,
  () => {
    const villageCodes = []
    const areaCodes = []
    const regionCodes = []
    matchState.search.area.forEach((v) => {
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
    matchState.search.regionCodes = regionCodes

    // 区域-商圈
    matchState.search.areaCodes = areaCodes

    // 区域-小区
    matchState.search.villageCodes = villageCodes
  }
)

const defaultCover = 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg'

// 需求id
const demandId = computed(() => {
  return params.demandId
})

// 客源id
const guestId = computed(() => {
  return params.guestId
})

// 客源信息
const guestData = computed(() => {
  return matchState.guestInfo || {}
})

// 客源电话
const guestTel = computed(() => {
  const guestTels = (matchState.guestInfo || {}).guestTel || []
  return guestTels[0]?.guestTel || '-'
})

// 根据用途change特色标签
const featureList = computed(() => {
  const featureData = matchState.featureData
  matchState.search.houseTagTypes = []
  const dict = {
    // 住宅
    1: featureData.residenceList,
    // 别墅
    2: featureData.villaList,
    // 公寓
    3: featureData.apartmentList,
    // 商铺
    4: featureData.shopsList,
    // 写字楼
    5: featureData.officeList,
    // 车位
    8: featureData.parkingList,
  }

  return matchState.search.purpose ? dict[`${matchState.search.purpose}`] : featureData.allList
})

// 回显区域需求
const handleAreaSearchReady = async (tree) => {
  await requestDemandInfo(params.demandId)
  const demandData = matchState.demandInfo || {}
  matchState.search.area = demandData.areaCodesList
}
</script>

<template>
  <div v-loading="loading" class="rent-match-content">
    <TableBox :total="matchState.total" :current="matchState.search.current" :size="matchState.search.size"
      :show-setting="false" show-toolbar content-padding="0" @ready="setMaxHeight" @currentChange="handleCurrentChange"
      @sizeChange="handleSizeChange">
      <template #header>
        <div class="title-bar">
          <div class="item">
            <span>客户姓名:</span>
            <span>{{ guestData.guestName || '-' }}</span>
          </div>
          <div>
            <span>性别:</span>
            <span>{{ guestData.guestSexName || '-' }}</span>
          </div>
          <div>
            <span>联系电话:</span>
            <span>{{ guestTel }}</span>
          </div>
          <div>
            <span>年龄:</span>
            <span>{{ guestData.guestAge || '-' }}岁</span>
          </div>
          <div>
            <span>婚姻状况:</span>
            <span>{{ guestData.guestMaritalStatusName || '-' }}</span>
          </div>
        </div>
        <QueryBox @search="handleSearch" @reset="handleReset">
          <template #show>
            <QueryItem label="区域选择" label-width="70">
              <AreaSearch v-model="matchState.search.area" multiple input-width="200px" @ready="handleAreaSearchReady" />
            </QueryItem>
            <QueryItem label="户室选择" label-width="70">
              <el-select v-model="matchState.search.numBedroomTypes" multiple placeholder="请选择" filterable
                class="jy-el-select">
                <el-option v-for="item in enumMap['HouseSecondHouseRoomEnum']" :key="item.code" :label="item.label"
                  :value="item.code" />
              </el-select>
            </QueryItem>
              <QueryItem label="面积区间" label-width="70">
                <IntervalSearch :placeholder="matchState.search.BUILD_AREA_TYPE" :enums="enumMap['HouseNewAreaScreenEnum']"
                  unit="㎡" :default-min="matchState.search.buildAreaSectionVO?.min"
                  :default-max="matchState.search.buildAreaSectionVO?.max"
                  @change="handleIntervalChange($event, 'BUILD_AREA_TYPE')" />
              </QueryItem>
              <QueryItem label="租金区间" label-width="70">
                <IntervalSearch :placeholder="matchState.search.MONTH_RENT_TYPE"
                  :enums="enumMap['HouseNewTotalPriceScreenEnum']" unit="万元"
                  :default-min="matchState.search.monthRentSectionVO?.min"
                  :default-max="matchState.search.monthRentSectionVO?.max"
                  @change="handleIntervalChange($event, 'MONTH_RENT_TYPE')" />
              </QueryItem>
              <QueryItem label="付款周期" label-width="70">
                <el-select v-model="matchState.search.payPeriod" placeholder="请选择" multiple filterable class="jy-el-select">
                  <el-option v-for="item in enumMap['LeasePayPeriodEnum']" :key="item.code" :label="item.label"
                    :value="item.code" />
                </el-select>
              </QueryItem>
          </template>
          <template #hide>
            <QueryItem label="角色房源" >
              <el-select v-model="matchState.search.peopleType" placeholder="请选择" filterable class="jy-mixin-select">
                <el-option v-for="item in enumMap['LeaseRelatedPeopleEnum']" :key="item.code" :label="item.label"
                  :value="item.code" />
              </el-select>
              <PeopleSearch ref="peopleSearchRef" v-model="matchState.search.peopleUserIds" />
            </QueryItem>
            <QueryItem label="小区名称" >
              <el-input v-model.trim="matchState.search.villageName" placeholder="请输入小区名称" />
            </QueryItem>
             <QueryItem label="房源编号">
              <el-input v-model.trim="matchState.search.codeDeal" placeholder="房源编号模糊搜索" />
            </QueryItem>
            <QueryItem label="房屋用途">
              <el-select v-model="matchState.search.purpose" placeholder="请选择" filterable class="jy-el-select">
                <el-option v-for="item in enumMap['HousePurposeEnum']" :key="item.code" :label="item.label"
                  :value="item.code" />
              </el-select>
            </QueryItem>
            <QueryItem label="朝向选择">
              <el-select v-model="matchState.search.directionTypes" multiple placeholder="请选择" filterable
                class="jy-el-select">
                <el-option v-for="item in enumMap['orientation_type']" :key="item.code" :label="item.label"
                  :value="item.code" />
              </el-select>
            </QueryItem>
            <QueryItem label="楼层选择">
              <IntervalSearch :placeholder="matchState.search.FLOOR_TYPE" :enums="enumMap['HouseSecondHouseFloorEnum']"
                unit="层" @change="handleIntervalChange($event, 'FLOOR_TYPE')" />
            </QueryItem>
            <QueryItem label="房屋配套">
              <el-select v-model="matchState.search.houseMatchingCodes" multiple placeholder="请选择" filterable
                class="jy-el-select">
                <el-option v-for="item in enumMap['HouseMatingEnum']" :key="item.code" :label="item.label"
                  :value="item.code" />
              </el-select>
            </QueryItem>
            <QueryItem label="标签特色">
              <el-select v-model="matchState.search.houseTagTypes" multiple placeholder="请选择" filterable
                class="jy-el-select">
                <el-option v-for="item in enumMap['LeaseTagEnum']" :key="item.code" :label="item.label"
                  :value="item.code" />
              </el-select>
            </QueryItem>
          </template>
        </QueryBox>
      </template>
       <template #toolbarLeft>
        <el-button class="jy-sort-btn jy-margin-l10"
          :class="matchState.search.sort?.includes('monthRent') ? 'active' : ''" @click="handleSort('monthRent')">
          租金排序
          <IconifyIconOffline v-if="matchState.search.sort?.includes('monthRent')"
            :icon="matchState.search.sort === '+monthRent' ? 'sort-up-line' : 'sort-down-line'" />
        </el-button>
        <el-button class="jy-sort-btn jy-margin-l10"
          :class="matchState.search.sort?.includes('buildArea') ? 'active' : ''" @click="handleSort('buildArea')">
          面积排序
          <IconifyIconOffline v-if="matchState.search.sort?.includes('buildArea')"
            :icon="matchState.search.sort === '+buildArea' ? 'sort-up-line' : 'sort-down-line'" />
        </el-button>
      </template>
      <el-row class="content-list">
        <el-col v-for="item in matchState.tableData" :key="item.id" :span="6" class="list-card">
          <el-image style="width: 140px; height: 105px" :src="item.coverUrl || defaultCover" fit="cover" />
          <div class="card-info">
            <div class="title-wrap">
              <span class="title">{{ item.nameVillage }}</span>
            </div>
            <div class="des">
              <span class="des-info">{{ item.toku || '-' }}</span>
              <span class="des-info">{{ item.buildArea || '' }}㎡</span>
            </div>
            <div class="des">{{ item.area || '' }}</div>
           <div class="num-wrap">
            <span class="interval">{{ item.monthRent || '' }}元/月</span>
          </div>
            <div class="operator-wrap">
              <el-button type="primary" size="small" plain @click="openDialog('writeRentBookedDialog', item.id)">约
                看</el-button>
              <el-button type="primary" size="small" plain @click="openDialog('writeRentTakeDialog', item.id)">带
                看</el-button>
            </div>
          </div>
        </el-col>
      </el-row>
    </TableBox>

    <!-- 录约看 -->
    <WriteRentBookedDialog v-if="dialog['writeRentBookedDialog']" :guest-id="guestId" :house-id="dialog.id"
      :guest-name="guestData.guestName" :guest-tel="guestTel"
      :demand-id="demandId" @close="closeDialog('writeRentBookedDialog')" @submit="handleSubmitWriteBooked" />

    <!-- 录带看 -->
    <WriteRentTakeDialog v-if="dialog['writeRentTakeDialog']" :guest-id="guestId" :house-id="dialog.id"
      :demand-id="demandId" :guest-name="guestData.guestName" :guest-tel="guestTel" @close="closeDialog('writeRentTakeDialog')" @submit="handleSubmitWriteTake" />
  </div>
</template>

<style lang="scss" scoped>
.rent-match-content {
  .title-bar {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 20px;
    border-bottom: 1px solid #e4e7ec;
    color: #b6babf;
    padding: 16px 16px;
  }

  .content-list {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: flex-start;
    padding-bottom: 45px;

    .list-card {
      display: flex;
      gap: 14px;
      width: 25%;
      min-width: 380px;
      padding-bottom: 15px;

      .card-info {
        .title-wrap {
          display: flex;

          .title {
            font-size: 16px;
            font-weight: 600;
            color: #252525;
          }

          .sub-title {
            padding-left: 10px;
            font-size: 14px;
            color: #f44336;
            font-weight: bold;
          }
        }

        .des {
          color: #b6babf;

          .des-info {
            padding-right: 10px;
          }
        }

        .num-wrap {
          .total {
            color: #fc3d4b;
            font-weight: bold;
          }

          .interval {
            color: #fc3d4b;
            font-weight: bold;
          }

          .unit {
            padding-left: 2px;
          }
        }

        .operator-wrap {
          display: flex;
        }
      }
    }
  }
}

// :deep(.)
:deep(.table-footer) {
  position: fixed;
  bottom: 10px;
  right: 16px;
}

:deep(.query-box) {
  padding-left: 0;
  padding-right: 0;
  border-bottom: 1px solid #e4e7ec;
}
</style>
