<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-30 08:43:54
 * @LastEditors: sunye
 * @LastEditTime: 2023-01-18 14:08:02
 * @FilePath: \juyao-platform\src\views\rent\decorationFee\dialog\EditDialog.vue
 * @Description: 费用摊销-修改
-->
<script lang="ts" setup>
import { storeDecorationAmortizationUpdateTime } from '@/api/shopRent'
import { ElMessage } from 'element-plus'
import moment from 'moment'
import { useDecorationFeeStore } from '../store/index'
import { stat } from 'fs'
const { feeState } = useDecorationFeeStore()

const state = reactive({
  visible: true,
  form: {
    startTime: '',
    endTime: '',
    id: '',
  },
})
const formRul = ref()
state.form.startTime = feeState.dialogInfo.startTime
  ? moment(feeState.dialogInfo.startTime, 'YYYYMMDDHHmmss').format('YYYY-MM-DD')
  : ''
state.form.endTime = feeState.dialogInfo.endTime
  ? moment(feeState.dialogInfo.endTime, 'YYYYMMDDHHmmss').format('YYYY-MM-DD')
  : ''
state.form.id = feeState.dialogInfo.id
console.log('state.form', state.form)
const emit = defineEmits(['onCancel', 'getList'])
const dialogChange = () => {
  emit('onCancel')
}
// 修改时间
const setDate = (formRul) => {
  formRul.validate(async (flag) => {
    if (flag) {
      if (new Date(state.form.startTime).getTime() > new Date(state.form.endTime).getTime()) {
        return ElMessage.error('开始时间不能大于结束时间!')
      }
      const res = await storeDecorationAmortizationUpdateTime(state.form.id, state.form)
      if (res.code === 200) {
        ElMessage.success('修改成功')
        emit('getList')
        dialogChange()
      }
    }
  })
}
</script>
<template>
  <el-dialog v-model="state.visible" title="修 改" width="500px" :before-close="dialogChange">
    <el-form ref="formRul" :model="state.form">
      <el-form-item prop="startTime" label="开始时间" :rules="[{ required: true, message: '请选择', trigger: 'blur' }]">
        <el-date-picker
          v-model="state.form.startTime"
          placeholder="请选择"
          clearable
          type="date"
          value-format="YYYY-MM-DD"
          format="YYYY-MM-DD"
        />
      </el-form-item>
      <el-form-item prop="endTime" label="结束时间" :rules="[{ required: true, message: '请选择', trigger: 'blur' }]">
        <el-date-picker
          v-model="state.form.endTime"
          placeholder="请选择"
          clearable
          type="date"
          value-format="YYYY-MM-DD"
          format="YYYY-MM-DD"
        />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="dialogChange">取 消</el-button>
      <el-button type="primary" @click="setDate(formRul)">确 定</el-button>
    </template>
  </el-dialog>
</template>
