<!--
 * @Description: 匹配客户
 * @Date: 2023-02-24 08:44:14
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-17 08:40:49
 * @FilePath: \juyao-business\src\views\house\rent\detail\components\Match.vue
-->
<script lang="ts" setup>
import * as api from '@/api/house/rent/detail'
import * as commonApi from '@/api/common'
import { getTreeNodePath } from '@/utils/utils'
import useEnum from '@/hook/useEnum'
import useColor from '@/hook/useColor'

const { initEnum, enumMap } = useEnum()
const { getColor, getName } = useColor()
const props = defineProps({
  id: String, //房源id
})
const state = reactive({
  tableData: [],
  loading: false,
  total: 0,
  current: 1,
  size: 10,
  area: [],
  room: '',
  price: '',
  measure: '',
  buttonType: false,
  listQuery: {
    numSection: {
      //户室区间
      min: '',
      max: '',
    },
    priceSection: {
      //价格区间
      max: '',
      min: '',
    },
    areaSection: {
      //面积区间
      max: '',
      min: '',
    },
    num: '', //户室选项code
    area: '', //建面选项code
    price: '', //售价选项code
    codeArea: '',
    codeRegion: '',
  },
  numSection: '请输入户室区间',
  priceSection: '请输入价格区间',
  areaSection: '请输入面积区间',
})

const options = ref([])
const propsCase = ref({
  value: 'code',
  label: 'name',
  children: 'children',
})
const params = {
  size: state.size,
  current: state.current,
  leaseId: props.id,
}
/* 获取匹配默认列表 */
const getList = async () => {
  const res = await api.queryGuestList(params)
  state.tableData = res.data || []
  state.total = res.total
}

/* 获取区域列表 */
const getTree = async () => {
  const res: any = await commonApi.commonAreaTree()
  options.value = res.data || []
  options.value.forEach((i) => {
    i?.children.forEach((j) => {
      delete j.children
    })
  })
}

// 获取合作类型
const cooperation = (type) => {
  const list = enumMap.value as EnumType
  let str = ''
  list['GuestLabelEnum'].forEach((i) => {
    if (i.code === type) {
      str = i.label
    }
  })
  return str
}

/* 开启关闭手动匹配 */
const manual = (type) => {
  if (type === 'open') {
    getSearchList()
    state.buttonType = true
  } else {
    state.buttonType = false
    getList()
  }
}
/* 获取搜索条件列表 */
const getSearchList = async () => {
  const res = await api.queryGuestCondition(props.id)
  // 户室区间
  state.listQuery.num = res.data.numBedroom
  state.numSection = res.data.numBedroomName
  // 面积区间
  state.listQuery.area = res.data.areaSection
  state.areaSection = res.data.areaSectionName
  // 价格区间
  state.priceSection = res.data.priceSectionName
  state.listQuery.price = res.data.priceSection
  // 区域
  state.listQuery.codeArea = res.data.codeArea
  state.listQuery.codeRegion = res.data.codeRegion
  //反显区域
  handleSetAreaSearch()
}
/* 回显区域需求 */
const handleSetAreaSearch = () => {
  const path = []
  const treePath = getTreeNodePath(options.value, state.listQuery.codeArea, 'code')
  path.push(treePath)
  state.area = path[0]
}
/* 获取区间搜索 */
const handleIntervalChange = (row, type) => {
  switch (type) {
    case 'numSection':
      state.listQuery.num = row.code
      state.listQuery.numSection = { max: row.max, min: row.min }
      state.numSection = row.code ? row.codeName : row.mixName
      break
    case 'priceSection':
      state.listQuery.price = row.code
      state.listQuery.priceSection = { max: row.max, min: row.min }
      state.priceSection = row.code ? row.codeName : row.mixName
      break
    case 'areaSection':
      state.listQuery.area = row.code
      state.listQuery.areaSection = { max: row.max, min: row.min }
      state.areaSection = row.code ? row.codeName : row.mixName
      break
  }
}
/* 搜索 */
const onSearch = () => {
  state.loading = true
  api
    .matchCustomersManualList({ ...params, ...state.listQuery })
    .then((res) => {
      state.tableData = res.data || []
      state.total = res.total
      state.loading = false
    })
    .catch(() => {
      state.loading = false
    })
}
/* 分页 */
const handleCurrentChange = (current) => {
  state.current = current
  state.buttonType ? getList() : getSearchList()
}
const sizeChange = (size) => {
  state.size = size
  state.current = 1
  state.buttonType ? getList() : getSearchList()
}

watch(
  () => state.area,
  (nVal) => {
    state.listQuery.codeRegion = nVal[0]
    state.listQuery.codeArea = nVal[1]
  }
)
initEnum()
getList()
getTree()
</script>
<template>
  <div>
    <TableBox
      :loading="state.loading"
      :show-setting="false"
      :total="state.total"
      :current="state.current"
      :size="state.size"
      @currentChange="handleCurrentChange"
      @sizeChange="sizeChange"
    >
      <template #header>
        <div class="match-box">
          <div v-if="state.buttonType" class="search-box">
            <!-- TODO:区域 -->
            <el-cascader v-model="state.area" :props="propsCase" style="width: 100%" :options="options" />
            <!-- <AreaSearch v-model="state.area" input-width="100px" @ready="handleSetAreaSearch" :checkStrictly="false" /> -->
            <!-- TODO:户室 -->
            <IntervalSearch
              :placeholder="state.numSection"
              :enums="enumMap['HouseSecondHouseRoomEnum']"
              unit="室"
              @change="handleIntervalChange($event, 'numSection')"
            />
            <!-- TODO:价格 -->
            <IntervalSearch
              :placeholder="state.priceSection"
              :enums="enumMap['AppLeasePriceScreenEnum']"
              unit="元"
              @change="handleIntervalChange($event, 'priceSection')"
            />
            <!-- TODO:面积 -->
            <IntervalSearch
              :placeholder="state.areaSection"
              :enums="enumMap['HouseNewAreaScreenEnum']"
              unit="㎡"
              @change="handleIntervalChange($event, 'areaSection')"
            />
          </div>
          <div v-if="state.buttonType">
            <el-button type="primary" @click="onSearch">搜索</el-button>
            <el-button @click="manual('close')">关闭手动匹配</el-button>
          </div>
        </div>
        <div v-if="!state.buttonType" class="close">
          <el-button @click="manual('open')">开启手动匹配</el-button>
        </div>
      </template>
      <template #default="{ maxHeight }">
        <el-table :style="{ height: maxHeight + 'px' }" border :data="state.tableData">
          <el-table-column prop="guestName" min-width="250" label="姓名">
            <!-- 标签 1:连环单 2：合作 3： 合作 4：即将逾期 5：带看 -->
            <template #default="{ row }">
              <div>{{ row.guestName }}</div>
              <div class="tag-box">
                <div
                  v-for="label in row.demandLabel?.filter((v) => v !== 0)"
                  :key="label"
                  :class="[getColor('customerDemandLabel', label), 'text']"
                >
                  {{ getName('customerDemandLabel', label) }}
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column prop="guestStatus" min-width="130" label="客源状态">
            <template #default="{ row }">
              {{ enumMap['GuestStatusEnum'].find((i) => i.code === row.guestStatus).label }}
            </template>
          </el-table-column>
          <el-table-column prop="demandScore" min-width="180" label="客源分" />
          <el-table-column prop="createTime" min-width="180" label="委托时间" />
          <el-table-column prop="lastWorkDay" min-width="180" label="维护状况" />
          <el-table-column prop="lookTime" min-width="180" label="最近带看时间" />
          <el-table-column prop="followStageTypeName" min-width="180" label="沟通阶段" />
          <el-table-column prop="demand" min-width="250" show-overflow-tooltip label="详细需求" />
        </el-table>
      </template>
    </TableBox>
  </div>
</template>
<style lang="scss" setup>
.match-box {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
}

.search-box {
  display: flex;
  min-width: 60%;
}

.close {
  width: 100%;
  text-align: right;
  margin-bottom: 20px;
}

.tag-box {
  display: flex;

  .text {
    margin-right: 5px;
  }
}
</style>
