<!--
 * @Description:匹配新房楼盘
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-12-19 16:24:31
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-16 20:17:56
-->
<script setup lang="ts">
import useLocation from '@/hook/useLocation'
import { isLoading as loading } from '@/utils/http'
import useDialog from '@/hook/useDialog'
import useNewMatch from '@/views/customer/source/management/hook/newDetail/useNewMatch'
import ReportDialog from '@/views/customer/source/management/dialog/ReportDialog.vue'
import { useDetailStore } from '@/views/customer/source/management/store/useDetailStore'
import { getTreeNodePath, shortcuts } from '@/utils/utils'

const { detailState } = useDetailStore()
const { params } = useLocation()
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
  handleIntervalChange,
  handleSort,
} = useNewMatch()

const emits = defineEmits(['close', 'submit'])
const defaultCover = 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg'

const handleSubmitReport = () => {
  closeDialog('reportDialog')
  getList()
}

// 将客源需求中筛选条件作为匹配房源的默认参数（总价、面积、用途、区域、居室、房态）
const initSearch = () => {
  console.log('detailState:::::', detailState)
  const demandData = detailState?.activeDetail || {}
  // 总价
  matchState.search.totalPriceSectionVO = {
    min: !demandData.priceMin ? '0' : `${demandData.priceMin}`,
    max: !demandData.priceMax ? null : `${demandData.priceMax}`,
  }
  // 面积
  matchState.search.areaSectionVO = {
    min: !demandData.areaMin ? '0' : `${demandData.areaMin}`,
    max: !demandData.areaMax ? null : `${demandData.areaMax}`,
  }
  // 用途
  matchState.search.purposeList = demandData.purpose ? [demandData.purpose] : null
  // 居室
  matchState.search.roomCodes = demandData.roomCodes
  // 房态
  matchState.search.flagExist = demandData.houseNewStatus
}

// 回显区域需求
const handleSetAreaSearch = (tree) => {
  const demandData = detailState?.activeDetail || {}
  const path = []
  if (demandData.areaCodes?.length > 0) {
    demandData.areaCodes.forEach((item) => {
      const treePath = getTreeNodePath(tree, item, 'code')
      path.push(treePath)
    })
  }
  matchState.search.expectAreaCodes = path
}

// 需求id
const demandId = computed(() => {
  return params.demandId
})

// 客源id
const guestId = computed(() => {
  return params.guestId
})

// 客源信息
const basicData = computed(() => {
  return detailState?.guestInfo || {}
})

// 客源本人电话号，默认为数组第一个
const guestTel = computed(() => {
  const guestInfo = detailState?.guestInfo || {}
  const guestTel = guestInfo.guestTel || []
  return guestTel?.length > 0 ? guestTel[0].guestTel : '-'
})

const init = () => {
  initEnums()
  initSearch()
  getList()
}

init()
</script>

<template>
  <div v-loading="loading" class="new-match-content">
    <TableBox
      :total="matchState.total"
      :current="matchState.search.current"
      :size="matchState.search.size"
      :show-setting="false"
      show-toolbar
      content-padding="0"
      @ready="setMaxHeight"
      @currentChange="handleCurrentChange"
      @sizeChange="handleSizeChange"
    >
      <template #header>
        <div class="title-bar">
          <div class="item">
            <span>客户姓名:</span>
            <span>{{ basicData.guestName || '-' }}</span>
          </div>
          <div>
            <span>性别:</span>
            <span>{{ basicData.guestSexName || '-' }}</span>
          </div>
          <div>
            <span>联系电话:</span>
            <span>{{ guestTel || '-' }}</span>
          </div>
          <div>
            <span>年龄:</span>
            <span>{{ basicData.guestAge || '-' }}</span>
          </div>
          <div>
            <span>婚姻状况:</span>
            <span>{{ basicData.guestMaritalStatusName || '-' }}</span>
          </div>
        </div>
        <QueryBox @search="handleSearch" @reset="handleReset">
          <template #show>
            <QueryItem label="特色" label-width="70" is-full-line>
              <el-checkbox-group v-model="matchState.search.featureList">
                <el-checkbox v-for="item in enumMap['HouseNewFeatureEnum']" :key="item.code" :label="item.code">{{
                  item.label
                }}</el-checkbox>
              </el-checkbox-group>
            </QueryItem>
            <QueryItem label="总价" label-width="70">
              <IntervalSearch
                :placeholder="matchState.search.TOTAL_PRICE_TYPE"
                :enums="enumMap['HouseNewTotalPriceScreenEnum']"
                unit="万"
                :default-min="matchState.search.totalPriceSectionVO?.min"
                :default-max="matchState.search.totalPriceSectionVO?.max"
                @change="handleIntervalChange($event, 'TOTAL_PRICE_TYPE')"
              />
            </QueryItem>
            <QueryItem label="单价" label-width="70">
              <IntervalSearch
                :placeholder="matchState.search.PRICE_TYPE"
                :enums="enumMap['HouseNewPriceScreenEnum']"
                unit="元"
                :default-min="matchState.search.priceSectionVO?.min"
                :default-max="matchState.search.priceSectionVO?.max"
                @change="handleIntervalChange($event, 'PRICE_TYPE')"
              />
            </QueryItem>
            <QueryItem label="区域" label-width="70">
              <AreaSearch
                v-model="matchState.search.expectAreaCodes"
                multiple
                input-width="200px"
                @ready="handleSetAreaSearch"
              />
            </QueryItem>
            <QueryItem label="面积" label-width="70">
              <IntervalSearch
                :placeholder="matchState.search.AREA_TYPE"
                :enums="enumMap['HouseNewAreaScreenEnum']"
                unit="㎡"
                :default-min="matchState.search.areaSectionVO?.min"
                :default-max="matchState.search.areaSectionVO?.max"
                @change="handleIntervalChange($event, 'AREA_TYPE')"
              />
            </QueryItem>
            <QueryItem label="居室" label-width="70">
              <el-select
                v-model="matchState.search.roomCodes"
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
            <QueryItem label="用途" label-width="70">
              <el-select
                v-model="matchState.search.purposeList"
                placeholder="请选择"
                multiple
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
          </template>
          <template #hide>
            <QueryItem label="装修" label-width="70">
              <el-select
                v-model="matchState.search.renovations"
                placeholder="请选择"
                multiple
                filterable
                class="jy-el-select"
              >
                <el-option
                  v-for="item in enumMap['HouseNewRenovationEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="房态" label-width="70">
              <el-select v-model="matchState.search.flagExist" placeholder="请选择" filterable class="jy-el-select">
                <el-option
                  v-for="item in enumMap['HouseNewExistingTypeEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="楼盘名称" label-width="70">
              <el-input v-model.trim="matchState.search.villageName" placeholder="楼盘名称模糊搜索" />
            </QueryItem>
            <QueryItem label="开盘时间" label-width="70">
              <el-date-picker
                v-model="matchState.search.openDateList"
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
                v-model="matchState.search.deliveryTimeList"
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
      <template #toolbarRight>
        <div
          class="jy-sort-btn"
          :class="matchState.search.sort?.includes('priceMin') ? 'active' : ''"
          @click="handleSort('priceMin')"
        >
          单价排序
          <IconifyIconOffline
            v-if="matchState.search.sort?.includes('priceMin')"
            :icon="matchState.search.sort === '+priceMin' ? 'sort-up-line' : 'sort-down-line'"
          />
        </div>
        <el-button
          class="jy-sort-btn jy-margin-l10"
          :class="matchState.search.sort?.includes('areaMin') ? 'active' : ''"
          @click="handleSort('areaMin')"
        >
          面积排序
          <IconifyIconOffline
            v-if="matchState.search.sort?.includes('areaMin')"
            :icon="matchState.search.sort === '+areaMin' ? 'sort-up-line' : 'sort-down-line'"
          />
        </el-button>
      </template>
      <el-row class="content-list">
        <el-col v-for="item in matchState.tableData" :key="item.id" :span="8" class="list-card">
          <img :style="{ width: '140px', height: '105px' }" :src="item.houseCover || defaultCover" fit="contain" />
          <div class="card-info">
            <div class="title">{{ item.villageName }}</div>
            <div class="des">
              <span class="des-info">居室: {{ item.room || '-' }}室</span>
              <span class="des-info">建面: {{ item.areaMin || '' }}~{{ item.areaMax || '' }}㎡</span>
            </div>
            <div class="des">{{ item.areaRegionName || '' }}</div>
            <div class="num">{{ item.priceMin || '' }}-{{ item.priceMax || '' }}元/㎡</div>
            <div>
              <el-button type="primary" size="small" plain @click="openDialog('reportDialog', item)">报 备</el-button>
            </div>
          </div>
        </el-col>
      </el-row>
    </TableBox>

    <!-- 新房报备 -->
    <ReportDialog
      v-if="dialog[`reportDialog`]"
      type="new-match-add"
      :guest-id="guestId"
      :demand-id="demandId"
      :house-id="dialog.row.id"
      @close="closeDialog('reportDialog')"
      @submit="handleSubmitReport"
    />
  </div>
</template>

<style lang="scss" scoped>
.new-match-content {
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
    padding: 0 16px;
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
            padding-left: 10px;
          }
        }

        .operator-wrap {
          display: flex;
          // gap: 10px;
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

// :deep(.el-image__inner) {
//   width: 140px;
//   height: 105px;
// }
</style>
