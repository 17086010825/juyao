<script setup lang="ts">
import { useRouter } from 'vue-router'

import TableVue from './components/Table.vue'
import SetChannelModalVue from './components/SetChannelModal/index.vue'
import SetHiddenNumberModalVue from './components/SerHiddenNumberModal/index.vue'
import RegionSearch from '@/components/linkage/RegionSearch.vue'
import ApplicationFilingModalVue from '@/views/house/newHouse/list/components/TableList/components/ApplicationFilingModal/index.vue'

import useMessage from '@/hook/useMessage'
import useEnum from '@/hook/useEnum'
import useTableColumns from '@/hook/useTableColumns'

import { useNewHouseListStore } from './store/useNewHouseListStore'
import {
  deleteNewHouseListItem,
  setDown,
  setTop,
  setTopCancel,
  setUp,
} from '@/api/house/newHouse/list'
import useJump from '@/hook/useJump'

const router = useRouter()

// 新房列表store
const newHouseListStore = useNewHouseListStore()

// 消息盒子
const { messageBox } = useMessage()

// 枚举
const { enumMap, initEnum } = useEnum()

// 列表配置项
const { columnList, initTableColumns, updateColumns } = useTableColumns()
const { jumpQuery } = useJump()

// 设置渠道modal
const setChannelModal = reactive({
  visible: false,
  title: '设置渠道',
  data: {},
})

// 隐号报备modal
const setHiddenNumberModal = reactive({
  visible: false,
  title: '是否支持隐号报备',
  data: {},
})

const applicationFilingModal = reactive({
  visible: false,
  title: '申请报备',
  data: {},
})

// 日期 TODO: 可以封装成公共的
const shortcuts = [
  {
    text: '近一周',
    value: () => {
      const end = new Date()
      const start = new Date()
      start.setTime(start.getTime() - 3600 * 1000 * 24 * 7)
      return [start, end]
    },
  },
  {
    text: '近一月',
    value: () => {
      const end = new Date()
      const start = new Date()
      start.setTime(start.getTime() - 3600 * 1000 * 24 * 30)
      return [start, end]
    },
  },
  {
    text: '近三个月',
    value: () => {
      const end = new Date()
      const start = new Date()
      start.setTime(start.getTime() - 3600 * 1000 * 24 * 90)
      return [start, end]
    },
  },
]

/**
 * @description:搜索
 * @return {*}
 */
const onSearch = () => {
  newHouseListStore.getList()
}
/**
 * @description: 重置
 * @return {*}
 */
const onReset = () => {
  newHouseListStore.listParamsReset()
  newHouseListStore.getList()
}

/**
 * @description:当前页发生变化
 * @param {*} current
 * @return {*}
 */
const handleCurrentChange = (current) => {
  newHouseListStore.listParams.current = current
  newHouseListStore.getList()
}

/**
 * @description: 当前页数量发生变化
 * @param {*} size
 * @return {*}
 */
const handleSizeChange = (size) => {
  newHouseListStore.listParams.size = size
  newHouseListStore.getList()
}

/**
 * @description: 详情
 * @param {*} row
 * @return {*}
 */
const handleDetail = (row) => {
  jumpQuery('newHouseDetail', { id: String(row.id) })
}

/**
 * @description: 删除
 * @param {*} row
 * @return {*}
 */
const handleDelete = (row) => {
  messageBox('删除', () => deleteNewHouseListItem(row), 'warning').then(() => {
    newHouseListStore.getList()
  })
}

/**
 * @description: 设置隐号
 * @return {*}
 */
const handleSetHiddenNumber = (row) => {
  setHiddenNumberModal.visible = true
  setHiddenNumberModal.data = {
    flagHiddenSign: row.flagHiddenSign,
    id: row.id,
    version: row.version,
  }
}

/**
 * @description: 置顶
 * @return {*}
 */
const handleTop = (row) => {
  messageBox('置顶', () => setTop(row), 'warning').then(() => {
    newHouseListStore.getList()
  })
}

/**
 * @description: 取消置顶
 * @return {*}
 */
const handleCancelTop = (row) => {
  messageBox('取消置顶', () => setTopCancel(row), 'warning').then(() => {
    newHouseListStore.getList()
  })
}

/**
 * @description: 设置渠道
 * @return {*}
 */
const handleSetChannel = (row) => {
  setChannelModal.visible = true
  setChannelModal.data = {
    checkWay: row.checkWay,
    id: row.id,
    version: row.version,
  }
}

/**
 * @description: 上架
 * @return {*}
 */
const handleShow = (row) => {
  messageBox('上架', () => setUp(row), 'warning').then(() => {
    newHouseListStore.getList()
  })
}

/**
 * @description: 下架
 * @return {*}
 */
const handleHide = (row) => {
  messageBox('下架', () => setDown(row), 'warning').then(() => {
    newHouseListStore.getList()
  })
}

/**
 * @description: 申请报备
 * @return {*}
 */
const handleApplicationFiling = (row) => {
  applicationFilingModal.visible = true
  applicationFilingModal.data = row
}

/**
 * @description: 标签和自定义 搜索组件改变时
 * @param {*} row
 * @param {*} type
 * @return {*}
 */
const handleIntervalChange = (row, type) => {
  console.log(row)
  switch (type) {
    case 'price':
      if (row.code) {
        newHouseListStore.listParams.priceType = row.code
        newHouseListStore.listParams.priceName = row.codeName

        newHouseListStore.listParams.priceSectionVO = { min: null, max: null }
      } else {
        newHouseListStore.listParams.priceSectionVO = {
          min: row.min,
          max: row.max,
        }
        newHouseListStore.listParams.priceName = row.codeName

        newHouseListStore.listParams.priceType = null
      }

      break
    case 'area':
      if (row.code) {
        newHouseListStore.listParams.areaType = row.code
        newHouseListStore.listParams.areaName = row.codeName

        newHouseListStore.listParams.areaSectionVO = { min: null, max: null }
      } else {
        newHouseListStore.listParams.areaSectionVO = {
          min: row.min,
          max: row.max,
        }
        newHouseListStore.listParams.areaName = row.codeName

        newHouseListStore.listParams.areaType = null
      }

      break
    case 'totalPrice':
      if (row.code) {
        newHouseListStore.listParams.totalPriceType = row.code
        newHouseListStore.listParams.totalPriceName = row.codeName

        newHouseListStore.listParams.totalPriceSectionVO = {
          min: null,
          max: null,
        }
      } else {
        newHouseListStore.listParams.totalPriceSectionVO = {
          min: row.min,
          max: row.max,
        }
        newHouseListStore.listParams.totalPriceName = row.mixName

        newHouseListStore.listParams.totalPriceType = null
      }

      break
  }
}

/**
 * @description: 初始化tableColumns
 * @return {*}
 */
const initColumns = () => initTableColumns('business_new_house')

const handleColumnsChange = async (columnsList: TableColumnsType[]) => {
  await updateColumns('business_new_house', columnsList)
  newHouseListStore.getList()
  initColumns()
}

onMounted(() => {
  newHouseListStore.getList()
  initEnum()
  initColumns()
})
</script>

<template>
  <div>
    <TableBox
      :loading="newHouseListStore.listLoadingStatus"
      :current="newHouseListStore.listParams.current"
      :size="newHouseListStore.listParams.size"
      :total="newHouseListStore.listTotal"
      :columns="columnList"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
      @columnsChange="handleColumnsChange"
      @refreshColumn="initColumns"
    >
      <template #header>
        <QueryBox has-more @search="onSearch" @reset="onReset">
          <template #show>
            <QueryItem label="区域选择">
              <RegionSearch
                :model-value="newHouseListStore.listParams.region"
                multiple
                @change="
                  (e) => {
                    newHouseListStore.listParams.region = e
                  }
                "
              />
            </QueryItem>

            <QueryItem label="楼盘名称">
              <el-input
                v-model="newHouseListStore.listParams.villageName"
                placeholder="请输入楼盘名称"
              />
            </QueryItem>
          </template>
          <template #hide>
            <QueryItem label="选择户型">
              <el-select
                v-model="newHouseListStore.listParams.roomCodes"
                multiple
              >
                <el-option
                  v-for="item in enumMap['HouseNewHouseTypeEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>

            <QueryItem label="售价区间">
              <IntervalSearch
                :placeholder="newHouseListStore.listParams.totalPriceName"
                :enums="enumMap['HouseNewTotalPriceScreenEnum']"
                unit="万"
                @change="handleIntervalChange($event, 'totalPrice')"
              />
            </QueryItem>

            <QueryItem label="单价区间">
              <IntervalSearch
                :placeholder="newHouseListStore.listParams.priceName"
                :enums="enumMap['HouseNewPriceScreenEnum']"
                unit="元"
                @change="handleIntervalChange($event, 'price')"
              />
            </QueryItem>

            <QueryItem label="面积区间">
              <IntervalSearch
                :placeholder="newHouseListStore.listParams.areaName"
                :enums="enumMap['HouseNewAreaScreenEnum']"
                unit="m²"
                @change="handleIntervalChange($event, 'area')"
              />
            </QueryItem>

            <QueryItem label="合同截止">
              <el-date-picker
                v-model="newHouseListStore.listParams.dealEndDateList"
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

            <QueryItem label="开盘时间">
              <el-date-picker
                v-model="newHouseListStore.listParams.openDateList"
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

            <QueryItem label="销售状态">
              <el-select
                v-model="newHouseListStore.listParams.saleStatus"
                multiple
              >
                <el-option
                  v-for="item in enumMap['HouseNewSaleStatusEnum']?.filter(
                    (i) => i.label,
                  )"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="装修">
              <el-select v-model="newHouseListStore.listParams.renovation">
                <el-option
                  v-for="item in enumMap['HouseNewRenovationEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="用途">
              <el-select
                v-model="newHouseListStore.listParams.purposeList"
                multiple
              >
                <el-option
                  v-for="item in enumMap['HousePurposeEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>

            <QueryItem label="特色">
              <el-select
                v-model="newHouseListStore.listParams.featureList"
                multiple
              >
                <el-option
                  v-for="item in enumMap['HouseNewFeatureEnum']"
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
        <TableVue
          :data="newHouseListStore.list"
          :column-list="columnList"
          :max-height="maxHeight"
          :enum-map="enumMap"
          @handle-delete="handleDelete"
          @handle-detail="handleDetail"
          @handle-top="handleTop"
          @handle-cancel-top="handleCancelTop"
          @handle-show="handleShow"
          @handle-hide="handleHide"
          @handle-set-channel="handleSetChannel"
          @handle-set-hidden-number="handleSetHiddenNumber"
          @handle-application-filing="handleApplicationFiling"
        />
      </template>
    </TableBox>

    <SetChannelModalVue
      :visible="setChannelModal.visible"
      :title="setChannelModal.title"
      :data="setChannelModal.data"
      :enum-map="enumMap"
      @close="setChannelModal.visible = false"
      @after-modal-submit="
        () => {
          setChannelModal.visible = false
          newHouseListStore.getList()
        }
      "
    />

    <SetHiddenNumberModalVue
      :visible="setHiddenNumberModal.visible"
      :title="setHiddenNumberModal.title"
      :data="setHiddenNumberModal.data"
      @close="setHiddenNumberModal.visible = false"
      @after-modal-submit="
        () => {
          setHiddenNumberModal.visible = false
          newHouseListStore.getList()
        }
      "
    />

    <ApplicationFilingModalVue
      :visible="applicationFilingModal.visible"
      :title="applicationFilingModal.title"
      :data="applicationFilingModal.data"
      @close="applicationFilingModal.visible = false"
      @after-modal-submit="
        () => {
          applicationFilingModal.visible = false
          newHouseListStore.getList()
        }
      "
    />
  </div>
</template>

<style lang="scss" scoped></style>
