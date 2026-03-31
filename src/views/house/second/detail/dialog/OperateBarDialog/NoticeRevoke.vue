<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2023-01-03 16:25:10
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-06 08:39:21
 * @FilePath: \juyao-platform\src\views\house\second\detail\dialog\OperateBarDialog\NoticeRevoke.vue
 * @Description: 通知撤单
-->
<script lang="ts" setup>
import { ElMessage } from 'element-plus'
import { noticeOfCancellation } from '@/api/house/second/operate'
import { getPerson } from '@/api/house/second/detail'
const emit = defineEmits(['onCancel', 'cancelTips', 'onSubmit', 'refresh'])
const props = defineProps({
  id: String, //房源id
})
const ruleFormRef = ref()
const state = reactive({
  visible: true,
  form: {
    dept: '',
    reason: '',
  },
})
const rules = reactive({
  reason: [{ required: true, message: '请输入撤单原因', trigger: 'blur' }],
})

// 获取变更人信息
const getList = () => {
  getPerson().then((res) => {
    state.form.dept = `${res.data.userName}-${res.data.deptName}`
  })
}

const onCancel = () => {
  emit('onCancel')
}
const onSubmit = (ruleFormRef) => {
  ruleFormRef.validate((valid) => {
    if (valid) {
      console.log(props.id, state.form.reason)
      noticeOfCancellation({ id: props.id, reason: state.form.reason }).then(
        (res) => {
          ElMessage.success('通知撤单成功')
          emit('refresh')
          emit('onCancel')
        },
      )
    }
  })
}

getList()
</script>
<template>
  <el-dialog
    v-model="state.visible"
    title="通知撤单"
    width="600px"
    :before-close="onCancel"
  >
    <el-form
      ref="ruleFormRef"
      :model="state.form"
      :rules="rules"
      label-width="120px"
    >
      <el-form-item label="操作人">
        <el-input v-model="state.form.dept" disabled />
      </el-form-item>
      <el-form-item label="撤单原因" prop="reason">
        <el-input
          v-model="state.form.reason"
          type="textarea"
          placeholder="请输入原因"
        />
      </el-form-item>
    </el-form>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="onCancel">取消</el-button>
        <el-button type="primary" @click="onSubmit(ruleFormRef)">
          提交
        </el-button>
      </span>
    </template>
  </el-dialog>
</template>
<style lang="scss" scoped>
.tung-box {
  display: flex;
}
</style>
