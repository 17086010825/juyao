<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-27 14:26:21
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-09-27 16:41:54
 * @FilePath: \juyao-platform\src\views\rent\rentExchange\dialog\StartTime.vue
 * @Description: 房租摊销-修改开始时间
-->
<script lang="ts" setup>
import { ElMessage } from 'element-plus'
import moment from 'moment'
import { updateStartDate } from '@/api/shopRent'
const emit = defineEmits(['onCancel', 'getList'])
const props = defineProps({
  info: {
    type: Object,
    default: () => {
      return {}
    },
  },
})
const state = reactive({
  visible: true,
  startDate: '',
  loading: false,
})

onMounted(() => {
  state.startDate = props.info.startTime
})
const onCancel = () => {
  emit('onCancel')
}
const onSubmit = () => {
  if (!state.startDate) {
    ElMessage.error('请选择日期')
    return
  }
  updateStartDate(props.info.id, moment(state.startDate).format('YYYYMMDD')).then((res) => {
    if (res.code === 200) {
      ElMessage.success('修改成功')
      emit('getList')
      onCancel
    }
  })
}

const disabledDate = (time: Date) => {
  return time.getTime() < Date.now()
}
</script>
<template>
  <el-dialog v-model="state.visible" title="选择日期" :before-close="onCancel" width="400px">
    <div class="remark">
      <div class="remark-text">日期</div>
      <el-date-picker v-model="state.startDate" type="date" placeholder="请选择" :disabled-date="disabledDate" />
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
