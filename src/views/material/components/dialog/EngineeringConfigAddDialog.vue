<!--
 * @Description: 工程工种人工配置 新增弹窗
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2022-01-12 09:09:28
 * @LastEditors: zengxianghui
 * @LastEditTime: 2022-02-22 18:25:08
-->

<template>
  <div>
    <el-dialog
      :title="data.type === 2 ? '新增' : '修改'"
      :visible="data.visible"
      width="1200px"
      :before-close="onClose"
    >
      <el-table ref="tableRef" :data="tableData" border :span-method="arraySpanMethod">
        <el-table-column width="50" label="序号" :index="indexMethod" type="index" />
        <el-table-column min-width="70" label="单位" prop="unit" />
        <el-table-column min-width="50" label="" prop="flag" align="center">
          <template #default="scope">
            <el-checkbox
              v-model="scope.row.pitchOn"
              :true-label="1"
              :false-label="0"
              @change="(data) => chooseFlag(scope, data)"
            />
          </template>
        </el-table-column>
        <el-table-column min-width="140" show-overflow-tooltip label="名称" prop="name" />
        <el-table-column min-width="170" align="right" label="参考金额" prop="referencePrice" />
        <el-table-column min-width="160" label="金额">
          <template #default="scope">
            <el-input-number
              v-if="scope.row.pitchOn"
              v-model="scope.row.price"
              size="small"
              controls-position="none"
              :max="Number(scope.row.maximumPrice)"
              :min="Number(scope.row.minimumPrice)"
            />
            <span v-else>-</span>
          </template>
        </el-table-column>
        <el-table-column min-width="300" label="备注" prop="remark" />
      </el-table>
      <template #footer>
        <div style="padding-right: 30px">
          <el-button @click="onClose">取 消</el-button>
          <el-button type="primary" @click="onCommit">确 定</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import {
  decorationProjectConfigurationAddWorkDetailByOuter,
  decorationProjectConfigurationAddWorkDetailByWithin,
  decorationProjectConfigurationEditByWork,
  decorationProjectConfigurationGetEditWorkDetailList,
  decorationProjectConfigurationGetWorkDetailList,
} from '@/api/renovation'
import useMaterialStore from '@/views/material/store'
import { errorMessage, successMessage } from '@/utils/message'
const {
  globalData: { dealCode, dealId, type },
} = useMaterialStore()
const emits = defineEmits(['dialogChange', 'commit'])
const props = defineProps({
  data: {
    type: Object,
    required: true,
  },
})
const state = reactive({
  indexTableData: [1],
  tableData: [],
})
const { indexTableData, tableData } = toRefs(state)
getList()
function getList() {
  // 获取列表
  let res: any = Promise.resolve(true)
  if (props.data.type === 4) {
    res = decorationProjectConfigurationGetEditWorkDetailList({
      natureId: props.data.details.natureId,
      ppid: props.data.details.id,
    })
  } else if (props.data.type === 2) {
    res = decorationProjectConfigurationGetWorkDetailList({
      natureId: props.data.details.natureId,
    })
  }
  res.then((res) => {
    if (res.code === 200) {
      console.log(res)
      state.tableData = res.data
      // this.tableData.forEach(ele => (ele.serialNumber = !!ele.pitchOn))
    }
  })
}
function onClose() {
  emits('dialogChange')
}
// 提交新增/修改
function onCommit() {
  const detailList = state.tableData.filter((e) => e.pitchOn)
  const flag = detailList.every((e) => {
    if (!e.price) {
      errorMessage('金额不能为0')
      return false
    }
    if (!(e.price <= e.maximumPrice && e.price >= e.minimumPrice)) {
      errorMessage('请检查金额是否输入正确')
      return false
    }
    return true
  })
  if (!detailList.length) {
    errorMessage('所选列表不能为空!')
    return
  }
  if (!flag) {
    return
  }
  // detailList.forEach(e => (e.pitchOn = null))
  // 工种性质
  const natureData = (props.data.details.natureEnum || []).find((e) => e.id === props.data.details.natureId) || {}
  // 工种
  const workData = (props.data.details.workTypeEnum || []).find((e) => e.code === props.data.details.workType) || {}
  let data = {
    natureId: natureData.id,
    natureName: natureData.name,
    workCode: workData.code,
    workId: workData.id,
    workName: workData.name,
    detailList,
    dealCode,
    dealId,
    type,
  }
  let request = props.data.innerAdd
    ? decorationProjectConfigurationAddWorkDetailByWithin
    : decorationProjectConfigurationAddWorkDetailByOuter
  if (props.data.type === 4) {
    request = decorationProjectConfigurationEditByWork
    data = props.data.details
    data.detailList = state.tableData.filter((e) => e.pitchOn === 1)
    data.id = props.data.details.id
  }
  if (request === decorationProjectConfigurationAddWorkDetailByWithin) {
    data.id = props.data.details.billId
  }
  // data.serialNumber = null
  request(data).then((res) => {
    if (res.code === 200) {
      successMessage('保存成功')
      onClose()
      emits('commit')
    }
  })
}
// 查找下一行 计算需要合并的行数
function selectNext(rowIndex, id, count) {
  let nextId
  if (state.tableData[rowIndex + 1]) {
    nextId = state.tableData[rowIndex + 1].workPid
  }
  if (id === nextId) {
    const initIndex = state.tableData.findIndex((e) => e.workPid === id)
    let lastIndex = initIndex
    let flag = true
    while (flag) {
      if (!state.tableData[lastIndex + 1] || id !== state.tableData[lastIndex + 1].workPid) {
        flag = false
      } else {
        count++
        lastIndex++
      }
    }
  }
  return [count, 1]
}

// 合并单元格
function arraySpanMethod({ row, column, rowIndex, columnIndex }) {
  const id = row.workPid // 当前行id
  const count = 1 // 要合并的行
  let prevId

  if (['unit'].includes(column.property) || !columnIndex) {
    if (rowIndex === 0) {
      if (rowIndex === state.tableData.length - 1) {
        return [1, 1]
      }
      return selectNext(rowIndex, id, count)
    } else if (rowIndex === state.tableData.length - 1) {
      prevId = state.tableData[rowIndex - 1].workPid
      return id === prevId ? [0, 0] : [count, 1]
    } else {
      prevId = state.tableData[rowIndex - 1].workPid
      if (id === prevId) {
        return [0, 0]
      } else {
        return selectNext(rowIndex, id, count)
      }
    }
  }
}
// 勾选时触发
function chooseFlag(scope, val) {
  if (!val) {
    return
  }
  state.tableData.forEach((ele) => {
    if (ele !== scope.row) {
      if (scope.row.workPid === ele.workPid) {
        ele.pitchOn = false
      }
    }
  })
}
// 自定义序号
function indexMethod(index) {
  const map = new Map()
  state.tableData.forEach((ele) => {
    map.set(ele.workPid, ele)
  })

  const i = [...map.values()].findIndex((e) => e.workPid === state.tableData[index].workPid)
  return i + 1
}
</script>

<style lang="scss" scoped></style>
