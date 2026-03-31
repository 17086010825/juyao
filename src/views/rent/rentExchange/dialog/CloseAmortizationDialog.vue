<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-27 13:52:08
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-11-29 10:56:02
 * @FilePath: \juyao-platform\src\views\rent\rentExchange\dialog\CloseAmortizationDialog.vue
 * @Description: 房租兑费-关闭摊销
-->
<script lang="ts" setup>
import { ElMessage, ElMessageBox } from 'element-plus'
import moment from 'moment'
import * as api from '@/api/shopRent'

const props = defineProps({
  // 摊销id
  amortizeId: {
    type: [Number, String],
    required: true,
  },
  // 关闭摊销类型
  type: {
    type: String,
    default: '',
  },
})
const emit = defineEmits(['onCancel', 'getList'])
const state = reactive({
  visible: true,
  remark: '',
  closeDate: '',
})

const disabledDate = (time: Date) => {
  return time.getTime() < Date.now()
}

const onCancel = () => {
  emit('onCancel')
}

const onSubmit = () => {
  if (!state.remark) {
    ElMessage.error('请输入关闭原因')
    return
  }
  api
    .closeAmortization(props.amortizeId, {
      id: props.amortizeId,
      remark: state.remark,
      closeDate: moment(state.closeDate).format('YYYYMMDD'),
    })
    .then((res) => {
      if (res.code === 200) {
        ElMessage.success('关闭成功')
        emit('onCancel')
        emit('getList')
      }
    })
}
</script>
<template>
  <el-dialog v-model="state.visible" title="关闭摊销" :before-close="onCancel" width="400px">
    <div>
      <div class="remark close-time">
        <div class="remark-text">关闭时间</div>
        <el-date-picker v-model="state.closeDate" type="date" placeholder="请选择" :picker-options="disabledDate" />
      </div>
      <div class="remark">
        <div class="remark-text reason">原因</div>
        <el-input v-model="state.remark" type="textarea" placeholder="请输入关闭原因" />
      </div>
    </div>

    <template #footer>
      <el-button @click="onCancel">取 消</el-button>
      <el-button type="primary" @click="onSubmit">确 定</el-button>
    </template>
  </el-dialog>
</template>
<style lang="scss" scoped>
.remark {
  display: flex;
  .remark-text {
    text-align: right;
    margin-right: 10px;
  }
  .reason {
    width: 70px;
  }
}
.close-time {
  margin-bottom: 15px;
}
</style>
