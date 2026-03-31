<!--
 * @Description: 出库单序时簿检索
 * @Version: 1.0
 * @Autor: zengxianghui
 * @Date: 2021-09-27 10:11:36
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-09-09 10:03:17
-->
<template>
  <div>
    <QueryBox class="search-form" @search="onSearch" @reset="onReset">
      <template #show>
        <QueryItem label="单据编号">
          <el-input v-model="search.outCode" placeholder="请输入单据编号" />
        </QueryItem>
        <QueryItem label="物料代码">
          <!--            v-interage-->
          <el-input v-model="search.goodsCode" placeholder="请输入物料代码" />
        </QueryItem>
        <QueryItem label="物料名称">
          <el-input v-model="search.goodsAbbr" placeholder="请输入物料名称" />
        </QueryItem>
        <QueryItem label="制单人"> (替换成PeopleSearch组件) </QueryItem>
        <QueryItem label="领料部门"> 替换成DeptSearch组件 </QueryItem>
      </template>
      <!-- 高级搜索 -->
      <template #hide>
        <QueryItem label="审核状态">
          <el-select v-model="search.checkStatus" placeholder="请选择" clearable style="width: 100%">
            <el-option v-for="item in statusOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </QueryItem>
        <QueryItem label="审核人"> (替换成PeopleSearch组件) </QueryItem>
        <QueryItem label="会计期间">
          <el-cascader
            v-model="search.durationBegin"
            style="width: 100%"
            :options="accountingOptions"
            :props="{ expandTrigger: 'hover' }"
          />
        </QueryItem>
        <QueryItem label="出库类型">
          <el-select v-model="search.outType" style="width: 100%">
            <el-option v-for="type in typeEnum" :key="type.code" :value="type.code" :label="type.name" />
          </el-select>
        </QueryItem>
        <QueryItem label="出库日期">
          <el-date-picker
            v-model="search.outDate"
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
      </template>
    </QueryBox>
  </div>
</template>

<script setup lang="ts">
import * as dict from '../hooks/dict'
import { generateDuration } from '../hooks/index'

const props = defineProps({
  value: {
    type: Object,
    default: () => ({}),
  },
})

const emit = defineEmits(['search', 'reset'])

const data = reactive({
  clearFlag: false,
  typeEnum: [
    { code: 1, name: '领用' },
    { code: 2, name: '盈亏' },
    { code: 3, name: '报损' },
    { code: 4, name: '赠送' },
    { code: 5, name: '现金' },
    { code: 6, name: '变现' },
    { code: 7, name: '摊销' },
  ],
  search: props.value,
  searchForm: {
    createUserIdList: [],
    checkUserIdList: [],
    deptIdList: [],
  },
  statusOptions: [],
  accountingOptions: generateDuration(),
})
const { clearFlag, typeEnum, search, searchForm, statusOptions, accountingOptions } = toRefs(data)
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

watch(
  () => data.searchForm.createUserIdList,
  (val) => {
    if (val && val.length > 0) {
      data.search.createBy = val[val.length - 1]
    }
  }
)

watch(
  () => data.searchForm.checkUserIdList,
  (val) => {
    if (val && val.length > 0) {
      data.search.checkUserId = val[val.length - 1]
    }
  }
)

watch(
  () => data.searchForm.deptIdList,
  (val) => {
    if (val && val.length === 1) {
      data.search.outParDeptId = val[0]
      data.search.outDeptId = ''
    }
    if (val && val.length === 2) {
      data.search.outParDeptId = ''
      data.search.outDeptId = val[1]
    }
  }
)

function onCreated() {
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
  data.clearFlag = true
  nextTick(() => {
    data.clearFlag = false
  })
  emit('reset')
}
</script>

<style lang="scss" scoped></style>
