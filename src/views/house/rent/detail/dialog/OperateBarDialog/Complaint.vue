<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2023-01-04 16:44:16
 * @LastEditors: sunye
 * @LastEditTime: 2023-02-21 09:57:45
 * @FilePath: \juyao-platform\src\views\house\rent\detail\dialog\OperateBarDialog\Complaint.vue
 * @Description: 举报
-->
<script lang="ts" setup>
import { ElMessage } from 'element-plus'
import { report } from '@/api/house/rent/operate'
import ErrorDialog from '@/views/house/second/detail/dialog/OperateBarDialog/ErrorDialog.vue'
import useEnum from '@/hook/useEnum'
const { initEnum, enumMap } = useEnum()
const props = defineProps({
  id: String, //房id
})
const emit = defineEmits(['onCancel', 'cancelTips', 'onSubmit', 'refresh'])
const ruleFormRef = ref()
const state = reactive({
  visible: true,
  form: {
    reportType: '',
    reason: '',
  },
  errorDialog: false,
  errorMessage: '',
})
const rules = reactive({
  reportType: [{ required: true, message: '请选择举报类型', trigger: 'change' }],
})

const onCancel = () => {
  emit('onCancel')
}
const onSubmit = (ruleFormRef) => {
  ruleFormRef.validate((valid) => {
    if (valid) {
      report(props.id, state.form.reportType, { reason: state.form.reason }).then((res) => {
        if (res.data.flagSucceed) {
          ElMessage.success('举报成功')
          emit('onCancel')
          emit('refresh')
        } else {
          state.errorDialog = true
          state.errorMessage = res.data.errorHint
        }
      })
    }
  })
}

initEnum()
</script>
<template>
  <div>
    <el-dialog v-model="state.visible" title="通知撤单" width="600px" :before-close="onCancel">
      <el-form ref="ruleFormRef" :model="state.form" :rules="rules" label-width="120px">
        <el-form-item label="举报类型" prop="reportType">
          <el-radio-group v-model="state.form.reportType">
            <el-radio v-for="item in enumMap['ReportTypeEnum']" :key="item.code" :label="item.code">{{
              item.label
            }}</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="举报原因" prop="reason">
          <el-input v-model="state.form.reason" type="textarea" placeholder="请输入举报原因" />
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="onCancel">取消</el-button>
          <el-button type="primary" @click="onSubmit(ruleFormRef)"> 提交 </el-button>
        </span>
      </template>
    </el-dialog>
    <!-- 公共组件：失败提醒 -->
    <ErrorDialog v-if="state.errorDialog" :message="state.errorMessage" @on-cancel="state.errorDialog = false" />
  </div>
</template>
<style lang="scss" scoped>
.tung-box {
  display: flex;
}
</style>
