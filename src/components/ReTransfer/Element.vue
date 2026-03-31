<!--
 * @Description: 人员选择穿梭框
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-09-19 11:21:33
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-16 19:55:27
-->
<script setup lang="ts">
import type { TransferColumnsType, TransferDataType } from './types'
const props = defineProps({
  // 左侧列表数据
  data: {
    type: Array as PropType<Array<TransferDataType>>,
    default: () => [],
  },
  // 右侧需要展示字段
  columns: {
    type: Array as PropType<Array<TransferColumnsType>>,
    default: () => [],
  },
  checked: {
    type: Array<string>,
    default: () => [],
  },
  title: {
    type: String,
    default: '成员选择',
  },
  searchPlaceholder: {
    type: String,
    default: '请输入姓名或者电话号进行检索',
  },
})

const emits = defineEmits(['change'])

const tableRef = ref()

const state = reactive({
  leftSearchText: null,
  rightSearchText: null,
  checkedRows: [] as Array<TransferDataType>,
  leftData: props.data,
  rightSearchColumns: [], // 右侧检索后数据集合
})

// 右侧列表数据
const rightList = computed(() => {
  return state.rightSearchText ? state.rightSearchColumns : state.checkedRows
})

// 右侧需要展示的字段
const checkedFields = computed(() => {
  return props.columns.filter((v) => v.checked).map((v) => v.prop)
})

// 右侧栏目本次选择的人数
const currentCheckedLength = computed(() => {
  return state.checkedRows.length - props.checked.length
})

// 移除右侧数据
const handleRemove = (index: number, id: string) => {
  // 当右侧存在检索时,需要清空rightSearchColumns中的数据
  if (state.rightSearchText) {
    const removeIndex = state.rightSearchColumns.findIndex((v) => v.id === id)
    state.rightSearchColumns.splice(removeIndex, 1)
  }
  const removeIndex = state.checkedRows.findIndex((v) => v.id === id)
  state.checkedRows.splice(removeIndex, 1)
  const removeRow = props.data.find((v) => v.id === id)
  tableRef.value.toggleRowSelection(removeRow, false)
}

const handleSelectAll = (selection) => {
  const orderList = []
  selection.forEach((v) => {
    if (props.checked.includes(v.id)) {
      orderList.push(v)
    } else {
      orderList.unshift(v)
    }
  })
  state.checkedRows = orderList
}

// 手动勾选checkbox
const handleSelection = (rows: Array<TransferDataType>, row: TransferDataType) => {
  // 当前勾选row若存在于rows中,则新增勾选，反之取消勾选
  if (rows.map((v) => v.id).includes(row.id)) {
    // 若勾选早就已存在的用户显，则放在数据最后面，反之则放在最前面
    if (props.checked.includes(row.id)) {
      state.checkedRows.push(row)
    } else {
      state.checkedRows.unshift(row)
    }
  } else {
    const removeIndex = state.checkedRows.findIndex((v) => v.id === row.id)
    state.checkedRows.splice(removeIndex, 1)
  }
}

// 判断checkbox是否可以勾选
const checkboxIsDisabled = (row) => {
  if (props.checked.includes(row.id) && state.checkedRows.map((v) => v.id).includes(row.id)) {
    return 0
  } else {
    return 1
  }
}

// 初始化右侧table数据
const initCheckedRows = () => {
  const orderList = []
  // 此处不用(state.leftData.filter.map)是要保持右侧数据的顺序和勾选数据的顺序保持一致
  props.checked.forEach((checkedId: string) => {
    const index = props.data.findIndex((v) => v.id === checkedId)
    const column = props.data[index]
    orderList.push(column)
  })
  state.checkedRows = orderList

  console.log('右侧数据：', state.checkedRows)
}

// 初始化默认勾选
const initCheckedStyle = () => {
  state.leftData.forEach((row) => {
    tableRef.value.toggleRowSelection(row, props.checked.includes(row.id))
  })
}

// 移除右侧所有已勾选数据
const handleRemoveAll = () => {
  state.checkedRows = []
  state.rightSearchColumns = []
  tableRef.value.clearSelection()
}

watchEffect(() => {
  emits(
    'change',
    state.checkedRows.map((v) => v.id)
  )
})

watch(
  () => [state.leftSearchText, state.rightSearchText],
  ([leftVal, rightVal]) => {
    // 左侧检索
    if (leftVal) {
      const searchFields = props.columns.filter((v) => v.search).map((v) => v.prop)

      const searchList = []
      props.data.forEach((item) => {
        searchFields.forEach((search) => {
          const searchString = `${item[search]}`
          const alreadyExistId = searchList.map((v) => v.id)
          if (!alreadyExistId.includes(item.id) && searchString.includes(leftVal)) {
            searchList.push(item)
          }
        })
      })

      state.leftData = searchList
    } else {
      state.leftData = props.data
    }

    // 右侧检索
    if (rightVal) {
      const searchFields = props.columns.filter((v) => v.search).map((v) => v.prop)
      const searchList = []
      state.checkedRows.forEach((item) => {
        searchFields.forEach((search) => {
          const searchString = `${item[search]}`
          const alreadyExistId = searchList.map((v) => v.id)
          if (!alreadyExistId.includes(item.id) && searchString.includes(rightVal)) {
            searchList.push(item)
          }
        })
      })
      state.rightSearchColumns = searchList
    }

    nextTick(() => {
      state.leftData.forEach((row) => {
        tableRef.value.toggleRowSelection(row, state.checkedRows.map((v) => v.id).includes(row.id))
      })

      // 左侧搜索时，重新设置勾选状态
      state.checkedRows.forEach((checkedItem: TransferDataType) => {
        const index = props.data.findIndex((v) => v.id === checkedItem.id)
        const row = props.data[index]
        tableRef.value.toggleRowSelection(row, true)
      })
    })
  }
)

onMounted(() => {
  initCheckedStyle()
  initCheckedRows()
  console.log('props.columns:::', props.columns)
})
</script>

<template>
  <div class="transfer-container">
    <div class="transfer-left">
      <div class="transfer-left-header">
        <el-input v-model="state.leftSearchText" :placeholder="props.searchPlaceholder" />
      </div>
      <div class="transfer-left-content">
        <!-- <el-table ref="tableRef" border row-key="id" :data="state.leftData" :max-height="410" @select="handleSelection" @select-all="handleSelectAll">
          <el-table-column type="selection" width="55" :selectable="checkboxIsDisabled" />
          <el-table-column
            v-for="(item, index) in props.columns"
            :key="`${index}_${item.prop}`"
            :prop="item.prop"
            :label="item.label"
            :min-width="item.width"
          >
            <template #default="{ row }">{{ row[item.prop] || '-' }}</template>
          </el-table-column>
        </el-table> -->
      </div>
    </div>
    <div class="transfer-right">
      <div class="transfer-right-header">
        <div class="right-header-wrap">
          <div class="right-header-title">{{ props.title }}</div>
          <div class="right-header-tip">
            本次选择<strong>{{ currentCheckedLength }}</strong
            >人,共有<strong>{{ state.checkedRows.length }}</strong
            >人
          </div>
        </div>
        <el-input v-model="state.rightSearchText" :placeholder="props.searchPlaceholder" />
      </div>
      <div class="transfer-right-content">
        <el-button class="remove-all" link type="primary" @click="handleRemoveAll">移除所有 </el-button>
        <div v-for="(item, index) in rightList" :key="item.id" class="content-item">
          <div class="content-item-wrap" :class="props.checked.includes(item.id) ? '' : 'checked-active'">
            <div v-for="field in checkedFields" :key="field" class="item-wrap-label">
              {{ item[field] }}
            </div>
          </div>
          <IconifyIconOffline class="content-item-close" icon="remove-filled" @click="handleRemove(index, item.id)" />
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.transfer-container {
  display: grid;
  grid-template-columns: 3fr 2fr;
  gap: 20px;
  .transfer-left {
    .transfer-left-header {
      padding-bottom: 10px;
    }
    .transfer-left-content {
    }
  }
  .transfer-right {
    .transfer-right-header {
      padding-bottom: 10px;
      .right-header-wrap {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding-bottom: 10px;
        .right-header-title {
          font-size: 1rem;
          font-weight: bold;
        }
        .right-header-tip {
        }
      }
    }
    .transfer-right-content {
      position: relative;
      border: 1px solid #ccc;
      padding: 10px;
      max-height: 375px;
      min-height: 375px;
      overflow-y: auto;
      .remove-all {
        position: absolute;
        top: 0;
        right: 0;
      }
      .content-item {
        display: flex;
        gap: 10px;
        align-items: center;
        padding-bottom: 10px;
        .checked-active {
          border: 1px solid #2196f3 !important;
          background: #2196f3 !important;
          color: #fff;
          font-weight: normal !important;
        }
        .content-item-wrap {
          display: flex;
          gap: 20px;
          padding: 4px 8px;
          border: 1px solid #ccc;
          background: #ccc;
          color: #fff;
          border-radius: 2px;
          min-width: 200px;
          font-weight: bold;
        }
        .content-item-close {
          cursor: pointer;
          font-size: 1.3rem;
        }
      }
    }
  }
}
</style>
