<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-23 13:22:08
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-09-23 13:24:46
 * @FilePath: \juyao-platform\src\views\rent\PaymentOrder\detailDialog\Amortization.vue
 * @Description: 付款单详情-修改摊销时间
-->
<script lang="ts" setup>
import moment from 'moment'
const emit = defineEmits(['cancel'])
const state = reactive({
  showTimeDialog: false,
  startTime: '',
})

const closeDialog = () => {
  emit('cancel')
}
</script>
<template>
  <el-dialog v-model="state.showTimeDialog" :before-close="closeDialog" width="700px" title="修改摊销时间">
    <div class="form-box">
      <label for="date" class="form-item-label"> 摊销开始时间: </label>
      <el-date-picker
        id="date"
        v-model="state.startTime"
        class="form-item-value"
        type="date"
        :placeholder="moment(new Date()).format('YYYY-MM-DD')"
      />
      <div>摊销结束时间:</div>
      <el-input disabled :value="new Date()" placeholder="" />
    </div>
    <div class="dialog-footer">
      <el-button @click="closeDialog">取 消</el-button>
      <el-button type="primary" @click="closeDialog">确 定</el-button>
    </div>
  </el-dialog>
</template>
