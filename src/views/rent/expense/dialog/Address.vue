<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-29 13:42:14
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-09-29 13:59:49
 * @FilePath: \juyao-platform\src\views\rent\expense\dialog\Address.vue
 * @Description: 费用摊销-修改地址
-->
<script lang="ts" setup>
import { ElMessage } from 'element-plus'
import * as api from '@/api/shopRent'
const props = defineProps({
  id: String,
})
const state = reactive({
  visible: true,
  address: '',
  enums: [],
})
const emit = defineEmits(['onCancel', 'getList'])
const dialogChange = () => {
  emit('onCancel')
}
//初始化数据
api.storeExpensesAmortizationGetStoreLeasingAmortization({ id: props.id }).then((res) => {
  if (res.code === 200) {
    state.enums = res.data
  }
})
// 提交
const onCommit = () => {
  api
    .storeExpensesAmortizationUpdate({
      contractCode: state.address,
      id: props.id,
    })
    .then((res) => {
      ElMessage.success('修改成功')
      dialogChange()
      emit('getList')
    })
}
</script>
<template>
  <el-dialog v-model="state.visible" width="700px" title="修改地址" :before-close="dialogChange">
    <el-form inline>
      <el-form-item label="部门地址">
        <el-select v-model="state.address">
          <el-option v-for="item in state.enums" :key="item.id" :value="item.contractCode" :label="item.houseAddress" />
        </el-select>
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="dialogChange">取 消</el-button>
      <el-button type="primary" @click="onCommit">确 定</el-button>
    </template>
  </el-dialog>
</template>
