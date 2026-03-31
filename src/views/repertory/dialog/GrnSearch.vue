<!--
 * @Description: 入库单序时簿检索
 * @Version: 1.0
 * @Autor: zengxianghui
 * @Date: 2021-09-27 08:16:36
 * @LastEditors: zengxianghui
 * @LastEditTime: 2021-12-03 09:33:48
-->
<template>
  <div>
    <QueryBox class="search-form" @search="onSearch" @reset="onReset">
      <template #show>
        <QueryItem label="单据编号">
          <el-input v-model="search.inCode" placeholder="请输入单据编号" />
        </QueryItem>
        <QueryItem label="物料代码">
          <!--            v-interage-->
          <el-input v-model="search.goodsCode" placeholder="请输入物料代码" />
        </QueryItem>
        <QueryItem label="物料名称">
          <el-input v-model="search.goodsAbbr" placeholder="请输入物料名称" />
        </QueryItem>
        <QueryItem label="仓库名称">
          <el-select v-model="search.storehouseId" filterable clearable placeholder="请选择">
            <el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </QueryItem>
        <QueryItem label="供应商">
          <el-select v-model="search.supplierId" filterable clearable placeholder="请选择">
            <el-option v-for="item in options2" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </QueryItem>
      </template>
      <!-- 高级搜索 -->
      <template #hide>
        <QueryItem label="审核状态">
          <el-select v-model="search.checkStatus" placeholder="请选择" clearable style="width: 100%">
            <el-option v-for="item in statusOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </QueryItem>

        <QueryItem label="单据日期">
          <el-date-picker
            v-model="search.inDate"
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
        <QueryItem label="会计期间">
          <el-cascader
            v-model="search.durationBegin"
            clearable
            style="width: 100%"
            :options="accountingOptions"
            :props="{ expandTrigger: 'hover' }"
          />
        </QueryItem>
      </template>
    </QueryBox>
  </div>
</template>

<script setup lang="ts">
import * as dict from '../hooks/dict'
import * as api from '@/api/inAndOutManagement'
const generateDuration = (startYear = 2021, year = 5) => {
  if (typeof startYear !== 'number' && `${startYear}`.length !== 4) throw new Error('请输入正确的年份')

  if (typeof year !== 'number') throw new Error('year type is Number')

  const months = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
  const yearArr = []
  for (let i = 0; i < year; i++) {
    yearArr.push({
      value: startYear + i,
      label: startYear + i,
      children: months.map((v) => ({
        value: v,
        label: `${v}期`,
      })),
    })
  }

  return yearArr
}

const props = defineProps({
  value: {
    type: Object,
    default: () => ({}),
  },
})

const emit = defineEmits(['search', 'reset'])

const data = reactive({
  search: props.value,
  accountingOptions: generateDuration(),
  statusOptions: null,
  options: [],
  options2: [],
})
const { search, accountingOptions, statusOptions, options, options2 } = toRefs(data)

watch(
  () => props.value,
  (val) => {
    data.search = val
  },
  {
    deep: true,
    immediate: true,
  }
)

watch(
  () => data.search.durationBegin,
  (val = []) => {
    if (val.length > 0) {
      const duration = val[1] < 10 ? `0${val[1]}` : val[1]
      data.search.term = `${val[0]}-${duration}`
      data.search.year = Number(val[0])
      data.search.duration = Number(val[1])
    }
  }
)

async function onCreated() {
  const res = await api.querySupplierDict()
  if (res.code === 200) {
    const options2 = (res.data || []).map((item) => ({
      value: item.id,
      label: item.supplierName,
    }))
    data.options2 = options2
  }
  const response = await api.requesStoreHouseType()
  const options = (response.data || []).map((item) => ({
    value: item.id,
    label: item.houseName,
  }))
  data.options = options
  initStatusOptions()
}
onCreated()

function initStatusOptions() {
  const statusOptions = Object.values(dict.checkStatus).map((item, index) => ({
    label: item,
    value: +Object.keys(dict.checkStatus)[index],
  }))
  data.statusOptions = statusOptions
}

function onSearch() {
  data.search.current = 1
  emit('search', data.search)
}

function onReset() {
  emit('reset')
}
</script>
