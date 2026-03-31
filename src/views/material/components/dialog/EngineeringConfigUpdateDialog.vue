<template>
  <div>
    <el-dialog :visible="data.visible" width="400px" :before-close="onClose" title="修改工种性质">
      <el-row v-for="item in state.tableData" :key="item.id">
        <div class="flex hz-mb10">
          <div class="left">
            <el-input v-model="item.workName" style="width: 100px" disabled />
            <el-input v-model="item.natureName" style="width: 100px" disabled />
          </div>
          <div class="btn">
            <el-link v-if="getHexAuth(item.buttonType, 256)" type="primary" @click="onUpdate(item)">修改</el-link>
            <el-link v-if="getHexAuth(item.buttonType, 4)" type="danger" @click="onDelete(item)">删除</el-link>
          </div>
        </div>
      </el-row>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ElMessageBox } from 'element-plus'
import {
  decorationProjectConfigurationDeleteWorkById,
  decorationProjectConfigurationGetEditWorkList,
} from '@/api/renovation'
import { getHexAuth } from '@/utils/material/utils'
import { successMessage } from '@/utils/message'
const emits = defineEmits(['update', 'commit', 'dialogChange'])
const props = defineProps({
  data: {
    type: Object,
    required: true,
  },
})
const state = reactive({
  tableData: [],
})
// 获取工种性质和工种名称 回显
function getData() {
  decorationProjectConfigurationGetEditWorkList({
    id: props.data.details.billId,
  }).then((res) => {
    if (res.code === 200) {
      state.tableData = res.data
    }
  })
}
// 修改
function onUpdate(data) {
  emits('update', data)
}
// 删除
function onDelete(data) {
  ElMessageBox.confirm('是否确认删除?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      decorationProjectConfigurationDeleteWorkById({ id: data.id }).then((res) => {
        if (res.code === 200) {
          successMessage('删除成功')
          onClose()
          emits('commit')
        }
      })
    })
    .catch(() => ({}))
}
function onClose() {
  emits('dialogChange')
}
getData()
</script>

<style lang="scss" scoped>
.flex {
  display: flex;
  grid-gap: 20px;
  justify-content: space-between;
  align-items: center;
  .left,
  .btn {
    display: flex;
    grid-gap: 20px;
  }
}
:deep(.hz-house-table td:first-child .cell) {
  padding-left: 12px;
  padding-right: 12px;
}
</style>
