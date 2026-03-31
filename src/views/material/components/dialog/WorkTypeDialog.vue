<!--
 * @Description: 选择工种性质
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2022-01-11 16:12:50
 * @LastEditors: 吴东宇
 * @LastEditTime: 2022-01-11 17:03:10
-->

<template>
  <div>
    <el-dialog title="选择工种性质" :visible="data.visible" width="500px" :before-close="onClose">
      <div>
        选择:
        <el-select v-model="value" style="width: 100px" placeholder="请选择" @change="onChange">
          <el-option v-for="item in workTypeEnum" :key="item.code" :label="item.name" :value="item.code" />
        </el-select>
        <el-select v-model="nature" placeholder="请选择">
          <el-option v-for="item in natureEnum" :key="item.id" :label="item.name" :value="item.id" />
        </el-select>
      </div>
      <template #footer>
        <div style="padding-right: 30px">
          <el-button @click="onClose">取 消</el-button>
          <el-button type="primary" @click="onCommit">确 定</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script lang="ts" setup>
import { decorationProjectConfigurationGetNatureList } from '@/api/renovation'
import { errorMessage } from '@/utils/message'
import useMaterialStore from '@/views/material/store'
const {
  globalData: { dealCode, dealId, type },
} = useMaterialStore()
const props = defineProps({
  data: {
    type: Object,
    required: true,
  },
})
const state = reactive({
  value: '',
  nature: '',
  workTypeEnum: [],
  natureEnum: [],
})
const emits = defineEmits(['commit', 'dialogChange'])
const { value, nature, workTypeEnum, natureEnum } = toRefs(state)
// get list
function getData() {
  // 获取工种和工种性质
  decorationProjectConfigurationGetNatureList({
    dealCode,
    dealId,
    type,
  }).then((res) => {
    if (res.code === 200) {
      console.log(res)
      state.workTypeEnum = res.data || []
    }
  })
}
// 打开新增弹窗
function onCommit() {
  if (!state.value) {
    return errorMessage('请选择工种')
  }
  if (!state.nature) {
    return errorMessage('请选择工种性质')
  }
  const args = {
    natureId: state.nature,
    workType: state.value,
    natureEnum: state.natureEnum,
    workTypeEnum: state.workTypeEnum,
  }
  if (props.data.details.billId) {
    args.billId = props.data.details.billId
  }
  emits('commit', args)
}
// 关闭弹窗
function onClose() {
  emits('dialogChange')
}
// 工种变化 刷新工种性质
function onChange(val) {
  const data = state.workTypeEnum.find((e) => e.code === val)
  state.natureEnum = []
  state.nature = ''
  if (data) {
    state.natureEnum = data.subordinateList || []
  }
}
</script>

<style></style>
