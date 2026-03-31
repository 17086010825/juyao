<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-28 16:11:17
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-11-30 09:51:48
 * @FilePath: \juyao-platform\src\views\rent\amortizationStore\dialog\CloseShop.vue
 * @Description: 摊销门店管理-闭店
-->
<script lang="ts" setup>
import { closeShop } from '@/api/shopRent'
import { ElMessage } from 'element-plus'
const props = defineProps({
  // 父级信息
  changeShop: {
    type: Object,
    default: () => {
      return {}
    },
  },
})
const state = reactive({
  time: '',
  visible: true,
  loading: false,
})
const emit = defineEmits(['onCancel', 'getList'])
const disabledDate = (time: Date) => {
  return time.getTime() < Date.now()
}
const onCancel = () => {
  emit('onCancel')
}
const commit = () => {
  if (!state.time) {
    return ElMessage.error('请选择闭店日期')
  }
  closeShop(props.changeShop.id, state.time).then((res) => {
    ElMessage.success('闭店成功')
    onCancel()
    emit('getList')
  })
}
</script>
<template>
  <el-dialog v-model="state.visible" title="闭店" :before-close="onCancel" width="400px">
    闭店时间：
    <el-date-picker
      v-model="state.time"
      type="date"
      placeholder="选择闭店日期"
      value-format="YYYY-MM-DD"
      :disabled-date="disabledDate"
    />
    <template #footer>
      <el-button @click="onCancel">取消</el-button>
      <el-button :loading="state.loading" type="primary" class="footer" @click="commit">确定 </el-button>
    </template>
  </el-dialog>
</template>
