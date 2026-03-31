<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-11-29 15:09:56
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-12-04 10:13:11
 * @FilePath: \juyao-platform\src\views\rent\decorationFee\dialog\ProportionDialog.vue
 * @Description: 装修费摊销-装修兑费摊销导出
-->
<script lang="ts" setup>
import { ElMessage } from 'element-plus'
import moment from 'moment'
import { storeDecorationAmortizationExport } from '@/api/export'
const state = reactive({
  visible: true,
  monthly: moment().format('YYYYMM'),
  loading: false,
})
const emit = defineEmits(['onCancel'])
const onCancel = () => {
  emit('onCancel')
}
const onSubmit = () => {
  if (!state.monthly) {
    ElMessage.error('请选择日期')
    return
  }
  state.loading = true
  storeDecorationAmortizationExport({ monthly: state.monthly || '' }).then((res) => {
    const blob = new Blob([res])
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.download = '装修费摊销.xls'
    link.href = url
    link.click()
    state.loading = false
    onCancel()
  })
}
</script>
<template>
  <el-dialog v-model="state.visible" title="选择日期" :before-close="onCancel" width="400px">
    <div class="remark">
      <div class="remark-text">日期</div>
      <el-date-picker
        v-model="state.monthly"
        type="month"
        value-format="YYYY-MM"
        format="YYYY-MM"
        placeholder="请选择"
      />
    </div>
    <template #footer>
      <el-button class="cancel" @click="onCancel">取 消</el-button>
      <el-button type="primary" :loading="state.loading" @click="onSubmit">确 定</el-button>
    </template>
  </el-dialog>
</template>
<style lang="scss" scoped>
.remark {
  display: flex;
  align-items: center;
  .remark-text {
    width: 60px;
    text-align: center;
  }
}
.cancel {
  margin-right: 10px;
}
</style>
