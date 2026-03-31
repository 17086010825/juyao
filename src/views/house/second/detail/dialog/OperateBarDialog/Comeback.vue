<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2023-01-03 15:41:02
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-06 10:31:15
 * @FilePath: \juyao-business\src\views\house\second\detail\dialog\OperateBarDialog\Comeback.vue
 * @Description: 翻盘
-->
<script lang="ts" setup>
import { ElMessage } from 'element-plus'
import { getPerson } from '@/api/house/second/detail'
import { turnOver } from '@/api/house/second/operate'
import PeopleSearch from '@/components/linkage/PeopleSearch.vue'
import ErrorDialog from '@/views/house/second/detail/dialog/OperateBarDialog/ErrorDialog.vue'
const props = defineProps({
  id: String//房源id
})
const emit = defineEmits(['onCancel', 'cancelTips', 'onSubmit', 'refresh'])
const ruleFormRef = ref()
const state = reactive({
  visible: true,
  form: {
    id: props.id,
    user: '',
    reason: '',
  },
  errorDialog: false,
  errorMessage: '',
})
const rules = reactive({
  reason: [{ required: true, message: '请输入翻盘原因', trigger: 'blur' }],
})

// 获取变更人信息
const getList = () => {
  getPerson().then((res) => {
    state.form.user = `${res.data.userName}-${res.data.deptName}`
  })
}

const onCancel = () => {
  emit('onCancel')
}
const onSubmit = (ruleFormRef) => {
  ruleFormRef.validate((valid) => {
    if (valid) {
      turnOver(state.form.id, state.form.reason).then((res) => {
        if (res.data.flagSucceed) {
          ElMessage.success('翻盘成功')
          emit('refresh')
          emit('onCancel')
        } else {
          state.errorDialog = true
          state.errorMessage = res.data.errorHint
        }
      })
    }
  })
}

getList()
</script>
<template>
  <div>
    <el-dialog v-model="state.visible" title="翻盘" width="600px" :before-close="onCancel">
      <el-form ref="ruleFormRef" :model="state.form" :rules="rules" label-width="120px">
        <el-form-item label="申请人" prop="userId">
          <el-input v-model="state.form.user" disabled />
        </el-form-item>
        <el-form-item label="翻盘原因" prop="reason">
          <el-input v-model="state.form.reason" type="textarea" placeholder="请输入原因" />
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
