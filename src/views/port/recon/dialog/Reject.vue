<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-19 11:13:13
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-09-19 14:11:37
 * @FilePath: \juyao-platform\src\views\port\recon\dialog\Reject.vue
 * @Description: 每日对账-统计-不通过dialog
-->
<script lang="ts" setup>
import { ElMessage } from 'element-plus'
import { useDialog } from '../hooks'
import { detailStatus } from '@/api/port'
const { state } = useDialog()
const props = defineProps({
  rejectId: {
    type: [Number, String],
    default: '',
  },
})
const emit = defineEmits(['onCancel', 'getList'])
const rejectRef = ref()

const onCancel = () => {
  emit('onCancel')
}
const submitReject = (rejectRef) => {
  rejectRef.validate((valid) => {
    if (valid) {
      detailStatus({
        id: props.rejectId,
        statusReason: state.rejectForm.reason,
        verifyStatus: 0,
      })
        .then((res) => {
          if (res.code === 200) {
            ElMessage.success('状态变更成功！')
            emit('onCancel')
            emit('getList')
          }
        })
        .catch()
    } else {
      return false
    }
  })
}
</script>
<template>
  <el-dialog v-model="state.rejectVisible" :before-close="onCancel" title="不通过" width="500px">
    <el-form ref="rejectRef" :model="state.rejectForm" label-width="100px">
      <el-form-item
        label="不通过原因"
        prop="reason"
        :rules="{
          required: true,
          message: '请输入不通过原因',
          trigger: 'change',
        }"
      >
        <el-input v-model="state.rejectForm.reason" type="textarea" rows="4" resize="none" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="onCancel()">取 消</el-button>
      <el-button type="primary" @click="submitReject(rejectRef)">确 定</el-button>
    </template>
  </el-dialog>
</template>
