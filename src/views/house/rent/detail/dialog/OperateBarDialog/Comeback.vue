<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2023-01-03 15:41:02
 * @LastEditors: sunye
 * @LastEditTime: 2023-02-21 09:57:58
 * @FilePath: \juyao-platform\src\views\house\rent\detail\dialog\OperateBarDialog\Comeback.vue
 * @Description: 翻盘
-->
<script lang="ts" setup>
import { ElMessage } from 'element-plus'
import { turnOver } from '@/api/house/rent/operate'
import PeopleSearch from '@/components/linkage/PeopleSearch.vue'
import ErrorDialog from '@/views/house/second/detail/dialog/OperateBarDialog/ErrorDialog.vue'
const emit = defineEmits(['onCancel', 'cancelTips', 'onSubmit', 'refresh'])
const ruleFormRef = ref()
const state = reactive({
  visible: true,
  form: {
    id: '',
    userId: [],
    reason: '',
  },
  errorDialog: false,
  errorMessage: '',
})
const rules = reactive({
  userId: [{ required: true, message: '请选择申请人', trigger: 'change' }],
  reason: [{ required: true, message: '请输入翻盘原因', trigger: 'blur' }],
})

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

watch(
  () => state.form.userId,
  (nVal) => {
    const len = nVal.length
    state.form.id = nVal[len - 1]
  }
)
</script>
<template>
  <div>
    <el-dialog v-model="state.visible" title="修改信息" width="600px" :before-close="onCancel">
      <el-form ref="ruleFormRef" :model="state.form" :rules="rules" label-width="120px">
        <el-form-item label="申请人" prop="userId">
          <PeopleSearch ref="peopleSearchRef" v-model="state.form.userId" />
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
