<!--
 * @Description: 人员选择穿梭框
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-09-19 11:21:33
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-16 19:55:45
-->
<script setup lang="ts">
import { VXETable } from 'vxe-table'
import type { VxeTableEvents, VxeTableInstance } from 'vxe-table'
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
const tableRef = ref<VxeTableInstance>()

const state = reactive({
  leftSearchText: null,
  rightSearchText: null,
  checkedRows: [] as Array<TransferDataType>,
  leftData: [] as Array<TransferDataType>,
})

// 判断checkbox是否可以勾选
const checkVisibleStatus = ({ row }) => {
  return !(props.checked.includes(row.id) && row.checked)
}

const initLeftData = () => {
  const defaultChecked = props.checked || []
  state.leftData = props.data.map((v) => {
    return {
      ...v,
      searched: false,
      checked: defaultChecked.includes(v.id),
    }
  })
  console.log('初始化后的表格数据：', state.leftData)
}

// 初始化右侧table数据
const initCheckedRows = () => {
  const orderList = []
  // 此处不用(state.leftData.filter.map)是要保持右侧数据的顺序和勾选数据的顺序保持一致
  props.checked.forEach((checkedId: string) => {
    const index = props.data.findIndex((v) => v.id === checkedId)
    if (index !== -1) {
      const column = props.data[index]
      orderList.push(column)
    }
  })
  state.checkedRows = orderList.map((v) => ({ ...v, rightSearched: false }))
  console.log('初始化右侧数据：', state.checkedRows)
}

// 手动勾选checkbox
const handleSelection: VxeTableEvents.CheckboxChange = ({ checked, row }) => {
  const $table = tableRef.value
  const records = $table.getCheckboxRecords()
  console.log(checked ? '勾选事件' : '取消事件', records)
  const findIndex = state.leftData.findIndex((v) => v.id === row.id)

  // 勾选: 若勾选早就已存在的用户显，则放在数据最后面，反之则放在最前面
  if (checked) {
    if (props.checked.includes(row.id)) {
      state.checkedRows.push(row)
    } else {
      state.checkedRows.unshift(row)
    }
    state.leftData[findIndex].checked = true
  }

  // 取消勾选时，删除当前勾选项
  if (!checked) {
    const removeIndex = state.checkedRows.findIndex((v) => v.id === row.id)
    state.checkedRows.splice(removeIndex, 1)
    state.leftData[findIndex].checked = false
  }
}

// 全部勾选
const handleSelectionAll: VxeTableEvents.CheckboxAll = ({ checked }) => {
  const $table = tableRef.value
  const records = $table.getCheckboxRecords()
  console.log(checked ? '所有勾选事件' : '所有取消事件', records)

  // 勾选所有: 将已存在的用户放在下面，行勾选的放在上面
  if (checked) {
    const checkedIds = records.map((v) => v.id)
    state.leftData.forEach((v) => {
      if (checkedIds.includes(v.id)) {
        v.checked = true
      }
    })

    records.forEach((v) => {
      const alreadyExistIds = state.checkedRows.map((c) => c.id)
      if (!alreadyExistIds.includes(v.id)) {
        if (props.checked.includes(v.id)) {
          state.checkedRows.push(v)
        } else {
          state.checkedRows.unshift(v)
        }
      }
    })
  }

  // 全部勾选取消：右侧保留已存在的用户
  if (!checked) {
    if (state.leftSearchText) {
      const searchCheckedIds = state.leftData.filter((v) => v.searched).map((v) => v.id)

      // 动态删除
      searchCheckedIds.forEach((v) => {
        const findIndex = state.checkedRows.findIndex((c) => c.id === v)
        if (findIndex !== -1) {
          state.checkedRows.splice(findIndex, 1)
        }
      })

      // 更新checked属性
      state.leftData.forEach((v) => {
        if (searchCheckedIds.includes(v.id)) {
          v.checked = false
        }
      })
    } else {
      initCheckedRows()
      initLeftData()
    }
  }
}

// 移除右侧数据
const handleRemove = (index: number, id: string) => {
  // 右侧表格
  const removeIndex = state.checkedRows.findIndex((v) => v.id === id)
  state.checkedRows.splice(removeIndex, 1)

  // 左侧表格
  const findIndex = state.leftData.findIndex((v) => v.id === id)
  state.leftData[findIndex].checked = false
}

// 移除右侧所有已勾选数据
const handleRemoveAll = () => {
  state.checkedRows = []
  state.leftData = state.leftData.map((v) => ({ ...v, checked: false }))
}

// 左侧检索
watch(
  () => state.leftSearchText,
  (nVal) => {
    if (nVal) {
      const searchFields = props.columns.filter((v) => v.search).map((v) => v.prop)
      const searchList = []
      state.leftData.forEach((item) => {
        searchFields.forEach((search) => {
          const searchString = `${item[search]}`
          const alreadyExistId = searchList.map((v) => v.id)
          if (!alreadyExistId.includes(item.id) && searchString.includes(nVal)) {
            item.searched = true
          }
        })
      })
    } else {
      state.leftData = state.leftData.map((v) => ({ ...v, searched: false }))
    }
  }
)

// 右侧检索
watch(
  () => state.rightSearchText,
  (nVal) => {
    if (nVal) {
      const searchFields = props.columns.filter((v) => v.search).map((v) => v.prop)

      const searchList = []
      state.checkedRows.forEach((item) => {
        searchFields.forEach((search) => {
          const searchString = `${item[search]}`
          const alreadyExistId = searchList.map((v) => v.id)
          if (!alreadyExistId.includes(item.id) && searchString.includes(nVal)) {
            item.rightSearched = true
          }
        })
      })
    } else {
      state.checkedRows = state.checkedRows.map((v) => ({ ...v, rightSearched: false }))
    }
  }
)

watchEffect(() => {
  emits(
    'change',
    state.checkedRows.map((v) => v.id)
  )
})

// 右侧列表数据
const rightList = computed(() => {
  return state.rightSearchText ? state.checkedRows.filter((v) => v.rightSearched) : state.checkedRows
})

// 右侧需要展示的字段
const checkedFields = computed(() => {
  return props.columns.filter((v) => v.checked).map((v) => v.prop)
})

// 右侧栏目本次选择的人数
const currentCheckedLength = computed(() => {
  return state.checkedRows.length - props.checked.length
})

// 左侧表格数据
const tableData = computed(() => {
  return state.leftSearchText ? state.leftData.filter((v) => v.searched) : state.leftData
})

onMounted(() => {
  initCheckedRows()
  initLeftData()
})
</script>

<template>
  <div class="transfer-container">
    <div class="transfer-left">
      <div class="transfer-left-header">
        <el-input v-model="state.leftSearchText" :placeholder="props.searchPlaceholder" />
      </div>
      <div class="transfer-left-content">
        <vxe-table
          ref="tableRef"
          border
          show-overflow
          keep-source
          height="410"
          :data="tableData"
          :checkbox-config="{ checkField: 'checked', checkMethod: checkVisibleStatus }"
          @checkbox-change="handleSelection"
          @checkbox-all="handleSelectionAll"
        >
          <vxe-column type="checkbox" width="60" />
          <vxe-column
            v-for="(item, index) in props.columns"
            :key="`${index}_${item.prop}`"
            :field="item.prop"
            :title="item.label"
            :min-width="item.width"
          >
            <template #default="{ row }">
              {{ row[item.prop] || '-' }}
            </template>
          </vxe-column>
        </vxe-table>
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
