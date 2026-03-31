<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-28 09:07:23
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-11-29 11:15:55
 * @FilePath: \juyao-platform\src\views\rent\rentExchange\dialog\ProportionDialog.vue
 * @Description: 房租兑费摊销-导出摊销比例
-->
<script lang="ts" setup>
import { ElMessage } from 'element-plus'
import moment from 'moment'
import { exportByMonthly } from '@/api/export'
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
  state.loading = true
  exportByMonthly({ monthly: state.monthly || '' }).then((res) => {
    const blob = new Blob([res])
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.download = '房租摊销.xls'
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
        value-format="YYYYMM"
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
